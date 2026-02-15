import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Package, Heart, LogOut, ChevronRight, Edit3, Save, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile: React.FC = () => {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    phoneNumber: user?.phoneNumber || '',
    address: user?.address || ''
  });

  const handleSave = async () => {
    await updateProfile(formData);
    setIsEditing(false);
    toast.success("Profile successfully updated!");
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16 animate-fade-in">
      <div className="space-y-4">
        <div className="flex items-center space-x-3 text-brand-500 bg-brand-50 w-fit px-4 py-1.5 rounded-full">
          <User className="h-4 w-4" />
          <span className="font-black uppercase tracking-widest text-[10px]">Dashboard</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter">My Account</h1>
        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Manage your presence and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-10 rounded-[4rem] premium-shadow border border-gray-50 flex flex-col items-center text-center group">
            <div className="relative mb-8">
               <div className="w-32 h-32 bg-brand-50 rounded-[3rem] flex items-center justify-center text-brand-500 border-4 border-white shadow-2xl shadow-brand-100 group-hover:scale-105 transition-transform duration-500">
                 <User className="h-14 w-14 stroke-[2px]" />
               </div>
               {user?.isAdmin && (
                  <div className="absolute -top-2 -right-2 bg-gray-900 text-white p-2.5 rounded-2xl shadow-xl border-4 border-white">
                    <ShieldCheck className="h-5 w-5 text-brand-500" />
                  </div>
               )}
            </div>
            
            <div className="space-y-2 mb-10">
               <h2 className="text-3xl font-black text-gray-900 tracking-tight">{user?.displayName}</h2>
               <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">{user?.email}</p>
            </div>
            
            <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-4 text-red-500 font-black bg-red-50 py-5 rounded-[1.5rem] hover:bg-red-500 hover:text-white transition-all active:scale-95 group/logout">
              <LogOut className="h-5 w-5 group-hover/logout:-translate-x-1 transition-transform" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="bg-white rounded-[3rem] premium-shadow border border-gray-50 overflow-hidden divide-y divide-gray-50">
            <Link to="/orders" className="flex items-center justify-between p-8 hover:bg-gray-50 transition-all group">
              <div className="flex items-center space-x-6">
                <div className="p-3 bg-brand-50 rounded-2xl group-hover:bg-brand-500 group-hover:text-white transition-all">
                  <Package className="h-6 w-6 text-brand-500 group-hover:text-white" />
                </div>
                <span className="font-black text-gray-700 uppercase tracking-widest text-[11px]">Recent Orders</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-300 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/wishlist" className="flex items-center justify-between p-8 hover:bg-gray-50 transition-all group">
              <div className="flex items-center space-x-6">
                <div className="p-3 bg-red-50 rounded-2xl group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Heart className="h-6 w-6 text-red-500 group-hover:text-white" />
                </div>
                <span className="font-black text-gray-700 uppercase tracking-widest text-[11px]">My Wishlist</span>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-300 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Content Details */}
        <div className="lg:col-span-3">
          <div className="bg-white p-10 md:p-16 rounded-[4rem] premium-shadow border border-gray-100 space-y-16 relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
              <div className="space-y-2">
                 <h3 className="text-4xl font-black text-gray-900 tracking-tighter">Information</h3>
                 <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Private details accessible only by you</p>
              </div>
              <button 
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={`flex items-center space-x-3 px-8 py-4 rounded-[1.5rem] font-black text-sm transition-all active:scale-95 shadow-xl ${
                  isEditing ? 'bg-green-500 text-white shadow-green-100' : 'bg-gray-900 text-white shadow-gray-200 hover:bg-brand-500'
                }`}
              >
                {isEditing ? <Save className="h-5 w-5" /> : <Edit3 className="h-5 w-5" />}
                <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              <div className="space-y-4">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Display Name</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-gray-50 border-none rounded-[1.5rem] py-6 px-8 focus:ring-4 focus:ring-brand-500/10 font-black transition-all placeholder:text-gray-300"
                    value={formData.displayName}
                    onChange={e => setFormData({...formData, displayName: e.target.value})}
                    placeholder="Enter full name"
                  />
                ) : (
                  <div className="bg-gray-50 p-6 rounded-[1.5rem] font-black text-gray-900 text-lg border border-transparent">{user?.displayName}</div>
                )}
              </div>
              
              <div className="space-y-4">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Contact Number</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-gray-50 border-none rounded-[1.5rem] py-6 px-8 focus:ring-4 focus:ring-brand-500/10 font-black transition-all placeholder:text-gray-300"
                    value={formData.phoneNumber}
                    onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                    placeholder="+91 XXXXX XXXXX"
                  />
                ) : (
                  <div className="bg-gray-50 p-6 rounded-[1.5rem] font-black text-gray-900 text-lg border border-transparent">{user?.phoneNumber || 'Not linked yet'}</div>
                )}
              </div>

              <div className="md:col-span-2 space-y-4">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Default Address</label>
                {isEditing ? (
                  <textarea 
                    rows={4}
                    className="w-full bg-gray-50 border-none rounded-[2rem] py-6 px-8 focus:ring-4 focus:ring-brand-500/10 font-black resize-none transition-all placeholder:text-gray-300"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                    placeholder="Provide full delivery address..."
                  />
                ) : (
                  <div className="bg-gray-50 p-8 rounded-[2rem] font-black text-gray-900 leading-relaxed min-h-[140px] border border-transparent">
                    {user?.address || 'Click edit to add a primary delivery address for faster checkouts.'}
                  </div>
                )}
              </div>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute -bottom-20 -right-20 p-12 opacity-[0.02] pointer-events-none">
               <User className="h-96 w-96 text-gray-900" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;