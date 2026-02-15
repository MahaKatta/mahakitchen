
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Package, Heart, LogOut, ChevronRight, Edit3, Save } from 'lucide-react';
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
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      <div className="space-y-1">
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter">My Account</h1>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Personalize your culinary experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] premium-shadow border border-gray-50 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-brand-50 rounded-[2.5rem] flex items-center justify-center text-brand-500 mb-6 border-4 border-white shadow-xl shadow-brand-100 animate-float">
              <User className="h-10 w-10" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">{user?.displayName}</h2>
            <p className="text-gray-400 text-sm font-medium mb-8">{user?.email}</p>
            <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-3 text-red-500 font-black bg-red-50 py-3.5 rounded-2xl hover:bg-red-500 hover:text-white transition-all active:scale-95">
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] premium-shadow border border-gray-50 overflow-hidden">
            <Link to="/orders" className="flex items-center justify-between p-6 hover:bg-gray-50 transition border-b border-gray-50 group">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-orange-50 rounded-xl group-hover:bg-brand-500 group-hover:text-white transition-all">
                  <Package className="h-5 w-5 text-brand-500 group-hover:text-white" />
                </div>
                <span className="font-bold text-gray-700">Track Orders</span>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-300" />
            </Link>
            <Link to="/wishlist" className="flex items-center justify-between p-6 hover:bg-gray-50 transition group">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-red-50 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Heart className="h-5 w-5 text-red-500 group-hover:text-white" />
                </div>
                <span className="font-bold text-gray-700">My Favorites</span>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-300" />
            </Link>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] premium-shadow border border-gray-50 space-y-10 relative overflow-hidden">
            <div className="flex justify-between items-center relative z-10">
              <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Information Details</h3>
              <button 
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-2xl font-black text-sm transition-all active:scale-95 ${
                  isEditing ? 'bg-green-500 text-white shadow-lg shadow-green-100' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {isEditing ? <Save className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
                <span>{isEditing ? 'Save Profile' : 'Edit Details'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Full Identity</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold transition-all"
                    value={formData.displayName}
                    onChange={e => setFormData({...formData, displayName: e.target.value})}
                    placeholder="Enter full name"
                  />
                ) : (
                  <div className="bg-gray-50 p-5 rounded-2xl font-extrabold text-gray-900">{user?.displayName}</div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Contact Number</label>
                {isEditing ? (
                  <input 
                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold transition-all"
                    value={formData.phoneNumber}
                    onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                    placeholder="+91 XXXXX XXXXX"
                  />
                ) : (
                  <div className="bg-gray-50 p-5 rounded-2xl font-extrabold text-gray-900">{user?.phoneNumber || 'Not provided'}</div>
                )}
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Saved Address</label>
                {isEditing ? (
                  <textarea 
                    rows={4}
                    className="w-full bg-gray-50 border-none rounded-[2rem] py-5 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold resize-none transition-all"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                    placeholder="House No, Street, Landmark..."
                  />
                ) : (
                  <div className="bg-gray-50 p-6 rounded-[2rem] font-extrabold text-gray-900 leading-relaxed min-h-[120px]">
                    {user?.address || 'Your home address will appear here. Edit to save it!'}
                  </div>
                )}
              </div>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
               <User className="h-64 w-64 text-gray-900" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
