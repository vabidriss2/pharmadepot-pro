import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Contact: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-slate-900">{t('contact.title')}</h1>
                    <p className="mt-4 text-slate-600">{t('contact.subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Contact Info & Form */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                        <h2 className="text-xl font-bold mb-6">{t('contact.formTitle')}</h2>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">{t('contact.name')}</label>
                                    <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Dr. Martin" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">{t('contact.email')}</label>
                                    <input type="email" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="pharmacie@email.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t('contact.subject')}</label>
                                <select className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option>{t('contact.subjects.account')}</option>
                                    <option>{t('contact.subjects.tracking')}</option>
                                    <option>{t('contact.subjects.claim')}</option>
                                    <option>{t('contact.subjects.other')}</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t('contact.message')}</label>
                                <textarea rows={4} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Votre message..."></textarea>
                            </div>
                            <button type="button" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                                {t('contact.send')}
                            </button>
                        </form>

                        <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex items-start gap-3">
                                <MapPin className="text-blue-600 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-slate-900">{t('contact.headquarters')}</h4>
                                    <p className="text-sm text-slate-500">12 Avenue de la Santé<br />75000 Paris, France</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="text-blue-600 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-slate-900">{t('contact.phone')}</h4>
                                    <p className="text-sm text-slate-500">+33 1 23 45 67 89</p>
                                    <p className="text-xs text-slate-400">{t('contact.freeCall')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="text-blue-600 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-slate-900">Email</h4>
                                    <p className="text-sm text-slate-500">contact@pharmadepot.fr</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock className="text-blue-600 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-slate-900">{t('contact.hours')}</h4>
                                    <p className="text-sm text-slate-500">Lun-Ven: 8h - 20h<br />Sam: 9h - 13h</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="bg-slate-200 rounded-2xl overflow-hidden h-[500px] shadow-sm relative group">
                        {/* Simulated Google Map */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615509614!3d48.85837007928757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1647526398486!5m2!1sfr!2sfr"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            title="Google Map"
                            className="grayscale group-hover:grayscale-0 transition-all duration-700"
                        ></iframe>
                        <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg max-w-xs">
                            <p className="text-xs font-bold text-slate-800">{t('contact.warehouse')}</p>
                            <p className="text-[10px] text-slate-500">{t('contact.warehouseAccess')}</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;