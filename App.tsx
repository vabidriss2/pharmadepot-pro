import React from 'react';
import Layout, { useLocation, Navigate } from './components/Layout';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import AdminDashboard from './pages/AdminDashboard';
import ClientDashboard from './pages/ClientDashboard';
import Contact from './pages/Contact';
import AIChatbot from './components/AIChatbot';
import { UserRole } from './types';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from './context/StoreContext';
import { useTranslation } from 'react-i18next';

const App: React.FC = () => {
  const { user, cart, login, logout, addToCart, updateCartQuantity, removeFromCart, cartTotal, clearCart } = useStore();
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const handleLogin = (role: 'admin' | 'client') => {
    login(role);
  };

  const renderContent = () => {
    // Basic routing logic matching pathname to components

    if (pathname === '/' || pathname === '') {
      // Need to pass addToCart wrapper if components expect it props, 
      // but better to refactor components to use useStore() too.
      // For now, pass context methods to keep compatibility with existing props if possible,
      // or we will refactor pages next.
      return <Home addToCart={addToCart} />;
    }

    if (pathname === '/catalogue') {
      return <Catalogue addToCart={addToCart} />;
    }

    if (pathname === '/contact') {
      return <Contact />;
    }

    if (pathname === '/admin') {
      return user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/login" />;
    }

    if (pathname === '/client-dashboard') {
      return user?.role === UserRole.PHARMACIST ? <ClientDashboard user={user} /> : <Navigate to="/login" />;
    }

    if (pathname === '/login') {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 bg-slate-50">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">{t('nav.login')} - Démo</h2>
            <p className="text-slate-500 mb-8">Choisissez un rôle pour tester l'application :</p>
            <div className="space-y-3">
              <button onClick={() => handleLogin('client')} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition-colors">
                Connexion Pharmacien
              </button>
              <button onClick={() => handleLogin('admin')} className="w-full bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-lg font-bold transition-colors">
                Connexion Administrateur
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (pathname === '/cart') {
      return (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold mb-6">{t('cart.title')}</h1>
          {cart.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-xl border border-slate-200">
              <p className="text-slate-500 text-lg mb-4">{t('cart.empty')}</p>
              <a href="#/catalogue" className="text-blue-600 font-medium hover:underline">{t('cart.back')}</a>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              {cart.map(item => (
                <div key={item.id} className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-500">{t('cart.unitPrice')}: {item.price.toFixed(2)}€</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-slate-300 rounded-lg">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="p-2 hover:bg-slate-100 text-slate-600 rounded-l-lg transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center font-medium text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="p-2 hover:bg-slate-100 text-slate-600 rounded-r-lg transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="w-24 text-right font-bold text-slate-900">
                      {(item.price * item.quantity).toFixed(2)}€
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              <div className="p-6 bg-slate-50 flex justify-between items-center">
                <span className="font-bold text-xl">{t('cart.totalHT')}</span>
                <span className="font-bold text-xl text-blue-600">{cartTotal.toFixed(2)}€</span>
              </div>
              <div className="p-6">
                <button onClick={() => { alert('Commande envoyée !'); clearCart(); }} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold">
                  {t('cart.checkout')}
                </button>
              </div>
            </div>
          )}
        </div>
      );
    }

    // Default fallback
    return <Navigate to="/" />;
  };

  return (
    <Layout user={user} onLogout={logout} cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}>
      {renderContent()}
      <AIChatbot />
    </Layout>
  );
};

export default App;