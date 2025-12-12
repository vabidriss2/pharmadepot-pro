import React, { useState, useEffect } from 'react';
import { MOCK_PRODUCTS } from '../services/mockData';
import { Product } from '../types';
import { Search, Filter, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from '../components/Layout';
import { useTranslation } from 'react-i18next';

interface CatalogueProps {
  addToCart: (product: Product) => void;
}

const Catalogue: React.FC<CatalogueProps> = ({ addToCart }) => {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<number>(100);

  // Derive categories from data
  const categories = ['all', ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];

  useEffect(() => {
    let filtered = MOCK_PRODUCTS;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(lowerTerm) ||
        p.description.toLowerCase().includes(lowerTerm) ||
        p.manufacturer.toLowerCase().includes(lowerTerm)
      );
    }

    filtered = filtered.filter(p => p.price <= priceRange);

    setProducts(filtered);
  }, [searchTerm, selectedCategory, priceRange]);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header & Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">{t('catalogue.title')}</h1>

          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder={t('catalogue.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
              />
              <Search className="absolute left-3 top-3.5 text-slate-400" size={20} />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 w-full md:w-auto items-center">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-slate-500" />
                <select
                  className="border border-slate-300 rounded-lg py-2 px-3 bg-white text-sm focus:outline-none focus:border-blue-500"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === 'all' ? t('catalogue.categoryAll') : cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">{t('catalogue.maxPrice')}: {priceRange}€</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-32 accent-blue-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-lg">{t('catalogue.noResults')}</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); setPriceRange(100); }}
              className="mt-4 text-blue-600 font-medium hover:underline"
            >
              {t('catalogue.resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all flex flex-col h-full group">
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.stock < product.minStockThreshold && (
                    <div className="absolute top-2 right-2 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <AlertCircle size={12} /> {t('catalogue.stockLow')}
                    </div>
                  )}
                  {product.requiresPrescription && (
                    <div className="absolute top-2 left-2 bg-blue-900/80 text-white px-2 py-1 rounded text-xs font-bold">
                      {t('catalogue.prescription')}
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider mb-1">{product.category}</div>
                    <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2">{product.name}</h3>
                    <p className="text-slate-500 text-sm mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                      <span>{t('catalogue.lab')}: {product.manufacturer}</span>
                      <span>•</span>
                      <span>{t('catalogue.dosage')}: {product.dosage}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <div>
                      <span className="block text-2xl font-bold text-slate-900">{product.price.toFixed(2)}€</span>
                      <span className="text-xs text-slate-400">{t('catalogue.priceHT')}</span>
                    </div>
                    {product.stock > 0 ? (
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                      >
                        {t('catalogue.addToCart')}
                      </button>
                    ) : (
                      <span className="text-red-500 text-sm font-medium bg-red-50 px-3 py-1 rounded">{t('catalogue.outOfStock')}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalogue;