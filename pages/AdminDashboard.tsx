import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { SALES_DATA } from '../services/mockData';
import { AlertTriangle, TrendingUp, Users, Package, FilterX, AlertCircle, Calendar, Plus, Edit, Trash2, X, Upload } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useTranslation } from 'react-i18next';

type ExpiryFilterType = 'all' | '3months' | '6months' | 'expired';

const AdminDashboard: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const { t } = useTranslation();

  const [filterLowStock, setFilterLowStock] = useState(false);
  const [expiryFilter, setExpiryFilter] = useState<ExpiryFilterType>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '', category: '', price: 0, stock: 0, minStockThreshold: 10,
    manufacturer: '', expiryDate: '', lotNumber: '', imageUrl: '', dosage: '', requiresPrescription: false
  });

  // Calculate stats
  const totalStockValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
  const lowStockCount = products.filter(p => p.stock < p.minStockThreshold).length;

  const checkExpiry = (dateStr: string, filter: ExpiryFilterType) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiryDate = new Date(dateStr);

    if (isNaN(expiryDate.getTime())) return false; // Handle invalid dates

    if (filter === 'expired') {
      return expiryDate < today;
    }

    if (filter === '3months') {
      const limit = new Date(today);
      limit.setMonth(limit.getMonth() + 3);
      return expiryDate >= today && expiryDate <= limit;
    }

    if (filter === '6months') {
      const limit = new Date(today);
      limit.setMonth(limit.getMonth() + 6);
      return expiryDate >= today && expiryDate <= limit;
    }

    return true;
  };

  const isExpiringSoon = (dateStr: string) => {
    const today = new Date();
    const expiryDate = new Date(dateStr);
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setMonth(today.getMonth() + 3);
    return expiryDate > today && expiryDate <= threeMonthsFromNow;
  };

  const displayedProducts = products.filter(p => {
    if (filterLowStock && p.stock >= p.minStockThreshold) return false;
    if (expiryFilter !== 'all') {
      return checkExpiry(p.expiryDate, expiryFilter);
    }
    return true;
  });

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      deleteProduct(id);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({ ...editingProduct, ...formData } as Product);
    } else {
      // Basic validation
      if (!formData.name || !formData.price) return;
      addProduct(formData as Omit<Product, 'id'>);
    }
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({}); // Reset
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-8">{t('admin.dashboard')}</h1>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 text-sm font-medium">Chiffre d'affaires</span>
              <TrendingUp className="text-green-500" size={20} />
            </div>
            <div className="text-2xl font-bold text-slate-900">124,500 €</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 text-sm font-medium">Valeur Stock</span>
              <Package className="text-blue-500" size={20} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{totalStockValue.toLocaleString()} €</div>
          </div>
          <div
            onClick={() => { setFilterLowStock(!filterLowStock); if (!filterLowStock) setExpiryFilter('all'); }}
            className={`bg-white p-6 rounded-xl shadow-sm border cursor-pointer transition-all ${filterLowStock ? 'border-red-500 ring-2 ring-red-100' : 'border-slate-200'}`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 text-sm font-medium">{t('admin.alerts')}</span>
              <AlertTriangle className="text-red-500" size={20} />
            </div>
            <div className="text-2xl font-bold text-red-600">{lowStockCount}</div>
          </div>
        </div>

        {/* Stock Management Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-bold text-slate-800">{t('admin.stockManagement')}</h3>
              <div className="relative">
                <select
                  value={expiryFilter}
                  onChange={(e) => setExpiryFilter(e.target.value as ExpiryFilterType)}
                  className="pl-2 pr-8 py-1.5 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  <option value="all">Toutes dates</option>
                  <option value="3months">Expire &lt; 3 mois</option>
                  <option value="expired">Expiré</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => { setEditingProduct(null); setFormData({}); setIsModalOpen(true); }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus size={16} /> {t('admin.addProduct')}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase font-medium text-xs">
                <tr>
                  <th className="px-6 py-4">Produit</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Prix</th>
                  <th className="px-6 py-4">Expiration</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedProducts.map(product => (
                  <tr key={product.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{product.name}</div>
                      <div className="text-slate-400 text-xs">{product.manufacturer}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`${product.stock < product.minStockThreshold ? 'text-red-600 font-bold' : ''}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">{(product.price).toFixed(2)} €</td>
                    <td className="px-6 py-4">
                      {isExpiringSoon(product.expiryDate) && <AlertCircle size={14} className="text-orange-500 inline mr-1" />}
                      {product.expiryDate}
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => handleEdit(product)} className="text-blue-600 hover:bg-blue-50 p-1.5 rounded"><Edit size={16} /></button>
                      <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-xl">
                <h2 className="text-xl font-bold">{editingProduct ? t('admin.editProduct') : t('admin.addProduct')}</h2>
                <button onClick={() => setIsModalOpen(false)}><X size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">{t('admin.form.name')}</label>
                    <input required type="text" className="w-full border rounded-lg p-2" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t('admin.form.category')}</label>
                    <input type="text" className="w-full border rounded-lg p-2" value={formData.category || ''} onChange={e => setFormData({ ...formData, category: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t('admin.form.manufacturer')}</label>
                    <input type="text" className="w-full border rounded-lg p-2" value={formData.manufacturer || ''} onChange={e => setFormData({ ...formData, manufacturer: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t('admin.form.price')}</label>
                    <input required type="number" step="0.01" className="w-full border rounded-lg p-2" value={formData.price || ''} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t('admin.form.stock')}</label>
                    <input required type="number" className="w-full border rounded-lg p-2" value={formData.stock || ''} onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">{t('admin.form.expiry')}</label>
                    <input type="date" className="w-full border rounded-lg p-2" value={formData.expiryDate || ''} onChange={e => setFormData({ ...formData, expiryDate: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1">{t('admin.form.image')}</label>
                    <div className="flex gap-4 items-center">
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                      {formData.imageUrl && <img src={formData.imageUrl} alt="Preview" className="h-10 w-10 object-cover rounded shadow" />}
                    </div>
                  </div>
                </div>
                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">{t('admin.form.cancel')}</button>
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">{t('admin.form.save')}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;