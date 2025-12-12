import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Pill, User as UserIcon, LogOut, LayoutDashboard, Languages } from 'lucide-react';
import { User, UserRole } from '../types';
import { useTranslation } from 'react-i18next';

// Minimal Router Implementation replacing react-router-dom
export const useLocation = () => {
  const [location, setLocation] = useState({
    pathname: window.location.hash.replace('#', '').split('?')[0] || '/',
    search: window.location.hash.split('?')[1] ? '?' + window.location.hash.split('?')[1] : ''
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      const [pathname, searchString] = hash.split('?');
      setLocation({
        pathname: pathname || '/',
        search: searchString ? '?' + searchString : ''
      });
    };

    if (!window.location.hash) {
      window.location.hash = '#/';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return location;
};

export const Link: React.FC<{ to: string; className?: string; children: React.ReactNode; title?: string }> = ({ to, className, children, title }) => {
  return (
    <a href={`#${to}`} className={className} title={title}>
      {children}
    </a>
  );
};

export const Navigate: React.FC<{ to: string }> = ({ to }) => {
  useEffect(() => {
    window.location.hash = '#' + to;
  }, [to]);
  return null;
};

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  cartCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, cartCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const { t, i18n } = useTranslation();
  const isActive = (path: string) => location.pathname === path ? "text-blue-600 font-semibold" : "text-slate-600 hover:text-blue-600";

  const toggleLang = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 md:px-8 flex justify-between items-center">
        <span>{t('app.subtitle')} - ISO 9001</span>
        <div className="flex gap-4 items-center">
          <button onClick={toggleLang} className="hover:text-white flex items-center gap-1 font-bold">
            <Languages size={14} /> {i18n.language.toUpperCase()}
          </button>
          <a href="#" className="hover:text-white hidden sm:inline">Support Technique</a>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Pill className="text-white h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900 leading-none">PharmaDepot</h1>
                  <span className="text-xs text-blue-600 font-medium tracking-wide">PRO</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={isActive('/')}>Accueil</Link>
              <Link to="/catalogue" className={isActive('/catalogue')}>Catalogue</Link>
              <Link to="/contact" className={isActive('/contact')}>Contact</Link>

              {user?.role === UserRole.ADMIN && (
                <Link to="/admin" className="text-red-600 font-medium hover:text-red-700 flex items-center gap-1">
                  <LayoutDashboard size={16} /> Admin
                </Link>
              )}

              {user?.role === UserRole.PHARMACIST && (
                <Link to="/client-dashboard" className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                  <LayoutDashboard size={16} /> Espace Pro
                </Link>
              )}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Cart */}
              <Link to="/cart" className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Auth */}
              {user ? (
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.companyName || user.role}</p>
                  </div>
                  <button
                    onClick={onLogout}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    title="Déconnexion"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
                >
                  <UserIcon size={18} /> Connexion Pro
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 p-2">
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-3 shadow-lg">
            <Link to="/" className="block py-2 text-slate-600 font-medium">Accueil</Link>
            <Link to="/catalogue" className="block py-2 text-slate-600 font-medium">Catalogue</Link>
            <Link to="/contact" className="block py-2 text-slate-600 font-medium">Contact</Link>
            {user && (
              <Link to={user.role === UserRole.ADMIN ? "/admin" : "/client-dashboard"} className="block py-2 text-blue-600 font-medium">
                Tableau de Bord
              </Link>
            )}
            <Link to="/cart" className="block py-2 text-slate-600 font-medium">Panier ({cartCount})</Link>
            {!user ? (
              <Link to="/login" className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-bold mt-4">Connexion Espace Pro</Link>
            ) : (
              <button onClick={onLogout} className="block w-full text-center border border-red-200 text-red-600 py-3 rounded-lg font-bold mt-4">Déconnexion</button>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded">
                <Pill className="text-white h-5 w-5" />
              </div>
              <span className="text-white text-lg font-bold">PharmaDepot</span>
            </div>
            <p className="text-sm leading-relaxed">
              Votre partenaire de confiance pour la distribution pharmaceutique.
              Service sécurisé, rapide et conforme aux normes BPD.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalogue" className="hover:text-blue-400">Catalogue Médicaments</Link></li>
              <li><Link to="/catalogue" className="hover:text-blue-400">Matériel Médical</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400">Devenir Partenaire</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Légal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-blue-400">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-blue-400">CGV Professionnels</a></li>
              <li><a href="#" className="hover:text-blue-400">Gestion des Cookies</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>12 Avenue de la Santé, 75000 Paris</li>
              <li>+33 1 23 45 67 89</li>
              <li>contact@pharmadepot-pro.fr</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-slate-800">
              <p className="text-xs">Agrément ANSM N° 123-456-789</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;