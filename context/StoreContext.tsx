import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, UserRole } from '../types';
import { MOCK_PRODUCTS } from '../services/mockData';

// Define context shape
interface StoreContextType {
    products: Product[];
    cart: CartItem[];
    user: User | null;
    // User Actions
    login: (role: 'admin' | 'client') => void;
    logout: () => void;
    // Product Actions
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (product: Product) => void;
    deleteProduct: (id: string) => void;
    // Cart Actions
    addToCart: (product: Product) => void;
    updateCartQuantity: (productId: string, delta: number) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    cartTotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // --- State ---
    const [products, setProducts] = useState<Product[]>(() => {
        const saved = localStorage.getItem('pharma_products');
        return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
    });

    const [cart, setCart] = useState<CartItem[]>(() => {
        const saved = localStorage.getItem('pharma_cart');
        return saved ? JSON.parse(saved) : [];
    });

    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('pharma_user');
        return saved ? JSON.parse(saved) : null;
    });

    // --- Persistence Effects ---
    useEffect(() => {
        localStorage.setItem('pharma_products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('pharma_cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('pharma_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('pharma_user');
        }
    }, [user]);

    // --- Handlers ---

    // Auth
    const login = (role: 'admin' | 'client') => {
        const MOCK_USERS: Record<string, User> = {
            'admin': { id: 'admin1', name: 'Admin Principal', email: 'admin@pharma.com', role: UserRole.ADMIN },
            'client': { id: 'user1', name: 'Jean Dupont', email: 'jean@pharmacie-dupont.fr', role: UserRole.PHARMACIST, companyName: 'Pharmacie du Centre', licenseNumber: 'PH-789552' }
        };
        setUser(MOCK_USERS[role]);
    };

    const logout = () => {
        setUser(null);
        setCart([]); // Optional: clear cart on logout
    };

    // Products
    const addProduct = (newProduct: Omit<Product, 'id'>) => {
        const product: Product = {
            ...newProduct,
            id: crypto.randomUUID()
        };
        setProducts(prev => [...prev, product]);
    };

    const updateProduct = (updatedProduct: Product) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    };

    const deleteProduct = (id: string) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    // Cart
    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(p => p.id === product.id);
            if (existing) {
                return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const updateCartQuantity = (productId: string, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                return { ...item, quantity: Math.max(0, item.quantity + delta) };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const removeFromCart = (productId: string) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <StoreContext.Provider value={{
            products,
            cart,
            user,
            login,
            logout,
            addProduct,
            updateProduct,
            deleteProduct,
            addToCart,
            updateCartQuantity,
            removeFromCart,
            clearCart,
            cartTotal
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
};
