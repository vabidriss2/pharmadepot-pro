import React from 'react';
import { Link } from '../components/Layout';
import { Truck, ShieldCheck, Clock, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { MOCK_PRODUCTS } from '../services/mockData';
import { Product } from '../types';

interface HomeProps {
  addToCart: (product: Product) => void;
}

import { useTranslation } from 'react-i18next';

const Home: React.FC<HomeProps> = ({ addToCart }) => {
  const { t } = useTranslation();
  // Sélection des produits pour "Produits à la une" de manière sécurisée
  const featuredProducts: Product[] = [];

  // Ajouter les 4 premiers produits
  MOCK_PRODUCTS.slice(0, 4).forEach(p => featuredProducts.push(p));

  // Ajouter le masque spécifique (id '6') s'il existe
  const mask = MOCK_PRODUCTS.find(p => p.id === '6');
  if (mask) {
    featuredProducts.push(mask);
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            {t('home.heroTitle')} <br /> <span className="text-blue-400">{t('home.heroSubtitle')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mb-10">
            {t('home.heroText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/catalogue" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-900/50 transition-all transform hover:-translate-y-1">
              {t('home.ctaCatalogue')}
            </Link>
            <Link to="/contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all">
              {t('home.ctaAccount')}
            </Link>
          </div>
        </div>
      </div>

      {/* Categories Teaser */}
      <div className="pt-20 pb-10 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{t('home.categoriesTitle')}</h2>
              <p className="mt-2 text-slate-600">{t('home.categoriesSubtitle')}</p>
            </div>
            <Link to="/catalogue" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1">
              {t('home.viewAll')} &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Médicaments', 'Matériel Médical', 'Parapharmacie', 'Orthopédie'].map((cat, idx) => (
              <Link key={idx} to={`/catalogue?cat=${cat}`} className="relative h-48 rounded-xl overflow-hidden group cursor-pointer block">
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10`} />
                <img
                  src={`https://picsum.photos/400/400?random=${idx + 10}`}
                  alt={cat}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute bottom-4 left-4 text-white font-bold text-lg z-20">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products / AI Recommendations */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-purple-100 p-2 rounded-lg">
              <ShoppingBag className="text-purple-600 w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">{t('home.featuredTitle')}</h2>
                <p className="text-slate-500 text-sm">{t('home.featuredSubtitle')}</p>
              </div>
              <div className="relative group">
                <Sparkles className="w-5 h-5 text-purple-600 cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 bg-slate-800 text-white text-xs p-3 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 text-center">
                  {t('home.aiTooltip')}
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-slate-800"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col group">
                <div className="h-40 overflow-hidden rounded-t-xl bg-slate-50 relative">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-800 shadow-sm">
                    {product.price.toFixed(2)} €
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <div className="text-xs text-blue-600 font-semibold mb-1 uppercase truncate">{product.category}</div>
                  <h3 className="font-bold text-slate-900 leading-tight mb-2 line-clamp-2 text-sm">{product.name}</h3>
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-slate-900 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={16} />
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">{t('home.whyChoose')}</h2>
            <p className="mt-4 text-slate-600">{t('home.whyChooseSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center group">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Truck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{t('home.features.truckTitle')}</h3>
              <p className="text-slate-600">{t('home.features.truckText')}</p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center group">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{t('home.features.shieldTitle')}</h3>
              <p className="text-slate-600">{t('home.features.shieldText')}</p>
            </div>

            <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center group">
              <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{t('home.features.searchTitle')}</h3>
              <p className="text-slate-600">{t('home.features.searchText')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;