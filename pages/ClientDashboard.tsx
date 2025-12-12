import React from 'react';
import { MOCK_ORDERS } from '../services/mockData';
import { User, Order } from '../types';
import { FileText, Package, Truck, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ClientDashboardProps {
  user: User;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ user }) => {
  const { t } = useTranslation();
  // In a real app, we would fetch orders based on user.id
  const myOrders = MOCK_ORDERS.filter(o => o.userId === user.id);

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'delivered': return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold flex items-center w-fit gap-1"><Truck size={12} /> {t('client.statusLabel.delivered')}</span>;
      case 'pending': return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-bold flex items-center w-fit gap-1"><Clock size={12} /> {t('client.statusLabel.pending')}</span>;
      case 'shipped': return <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-bold flex items-center w-fit gap-1"><Package size={12} /> {t('client.statusLabel.shipped')}</span>;
      default: return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-bold">{t('client.statusLabel.unknown')}</span>;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Profile */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-slate-900">{user.companyName}</h1>
            <p className="text-slate-500">{t('client.pharmacist')}: {user.name}</p>
            <p className="text-slate-500 text-sm">{t('client.license')}: {user.licenseNumber || 'N/A'}</p>
            <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
              <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">{t('client.editProfile')}</button>
              <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">{t('client.addresses')}</button>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg text-blue-800 text-sm max-w-xs">
            <h4 className="font-bold mb-1">{t('client.status')}</h4>
            <p>{t('client.statusInfo')}</p>
          </div>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">{t('client.orderHistory')}</h2>
          </div>

          {myOrders.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              {t('client.noOrders')}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase font-medium text-xs">
                  <tr>
                    <th className="px-6 py-4">{t('client.table.orderNo')}</th>
                    <th className="px-6 py-4">{t('client.table.date')}</th>
                    <th className="px-6 py-4">{t('client.table.total')}</th>
                    <th className="px-6 py-4">{t('client.table.status')}</th>
                    <th className="px-6 py-4">{t('client.table.documents')}</th>
                    <th className="px-6 py-4 text-right">{t('client.table.details')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myOrders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">{order.id}</td>
                      <td className="px-6 py-4 text-slate-600">{order.date}</td>
                      <td className="px-6 py-4 font-bold">{order.total.toFixed(2)} €</td>
                      <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                      <td className="px-6 py-4">
                        <button className="flex items-center gap-1 text-blue-600 hover:underline text-xs">
                          <FileText size={14} /> {t('client.table.invoice')}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-blue-600 font-medium hover:underline">{t('client.table.view')}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ClientDashboard;