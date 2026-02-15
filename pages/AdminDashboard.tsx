
import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Plus, Edit, Trash2, LayoutDashboard, Utensils, ClipboardList, MessageSquare, Users, Check, X, ArrowUpRight, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { FoodItem, FoodCategory } from '../types';

const INITIAL_MENU: FoodItem[] = [
  { id: '1', name: 'Royal Chicken Biryani', category: 'Biryani', price: 280, imageURL: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=800&auto=format&fit=crop', description: 'Experience royalty in every bite with our authentic long-grain basmati biryani.', availability: true },
  { id: '2', name: 'Executive Veg Thali', category: 'Meals', price: 150, imageURL: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop', description: 'A curated selection of seasonal curries, fresh rotis, and fragrant rice.', availability: true },
  { id: '3', name: 'Crunchy Gobi Starters', category: 'Starters', price: 120, imageURL: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800&auto=format&fit=crop', description: 'Perfectly tossed cauliflower in our signature spice blend.', availability: true },
  { id: '4', name: 'Royal Mango Lassi', category: 'Drinks', price: 80, imageURL: 'https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=800&auto=format&fit=crop', description: 'Chilled, creamy yogurt blended with the finest Alphanso mangoes.', availability: true },
];

const AdminOverview = () => (
  <div className="space-y-12 animate-slide-up">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
       <div className="space-y-1">
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter">General Overview</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Real-time statistics for Maha Kitchen</p>
       </div>
       <div className="flex items-center space-x-3 bg-green-50 px-6 py-3 rounded-2xl border border-green-100 text-green-700 font-black text-sm">
          <TrendingUp className="h-5 w-5" />
          <span>+12.5% Growth today</span>
       </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Revenue', value: '₹45,200', color: 'bg-blue-600', trend: '+₹2.4k', icon: ArrowUpRight },
        { label: 'Live Orders', value: '12', color: 'bg-brand-500', trend: 'Active', icon: ClipboardList },
        { label: 'Menu Items', value: '48', color: 'bg-purple-600', trend: 'Healthy', icon: Utensils },
        { label: 'New Users', value: '1,204', color: 'bg-gray-900', trend: '+45', icon: Users },
      ].map((stat, i) => (
        <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 flex flex-col justify-between space-y-6 hover:shadow-xl transition-all duration-500 group">
          <div className="flex justify-between items-start">
            <div className={`${stat.color} p-4 rounded-[1.5rem] text-white shadow-lg shadow-gray-100 group-hover:scale-110 transition-transform`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">{stat.trend}</span>
          </div>
          <div className="space-y-1">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-gray-900 tracking-tighter">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
    
    <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
      <div className="flex items-center justify-between">
         <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Live Orders</h3>
         <button className="text-brand-500 font-black text-xs uppercase tracking-widest hover:underline">View All History</button>
      </div>
      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-left border-separate border-spacing-y-4">
          <thead className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="pb-4 px-6">ID</th>
              <th className="pb-4 px-6">Customer</th>
              <th className="pb-4 px-6">Total Amount</th>
              <th className="pb-4 px-6">Status</th>
              <th className="pb-4 px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="space-y-4">
            {[1, 2, 3, 4].map((_, i) => (
              <tr key={i} className="bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all duration-300 rounded-[2rem] group">
                <td className="py-6 px-6 font-black text-gray-900 rounded-l-[1.5rem]">#ORD{9210 + i}</td>
                <td className="py-6 px-6">
                   <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 bg-brand-100 text-brand-700 font-black rounded-full flex items-center justify-center text-[10px]">JD</div>
                      <span className="font-bold text-gray-700">John Doe</span>
                   </div>
                </td>
                <td className="py-6 px-6 font-black text-gray-900 tracking-tight">₹440</td>
                <td className="py-6 px-6">
                  <span className="px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-100">Preparing</span>
                </td>
                <td className="py-6 px-6 rounded-r-[1.5rem] text-right">
                  <div className="flex justify-end space-x-2">
                    <button className="p-3 bg-white text-green-600 hover:bg-green-500 hover:text-white rounded-xl shadow-sm border border-gray-100 transition-all"><Check className="h-4 w-4" /></button>
                    <button className="p-3 bg-white text-red-600 hover:bg-red-500 hover:text-white rounded-xl shadow-sm border border-gray-100 transition-all"><X className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const ManageMenu = () => {
  const [items, setItems] = useState<FoodItem[]>(INITIAL_MENU);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [formData, setFormData] = useState<Partial<FoodItem>>({
    name: '',
    category: 'Biryani',
    price: 0,
    imageURL: '',
    description: '',
    availability: true
  });

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({ name: '', category: 'Biryani', price: 0, imageURL: '', description: '', availability: true });
    setShowModal(true);
  };

  const openEditModal = (item: FoodItem) => {
    setEditingItem(item);
    setFormData(item);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setItems(prev => prev.filter(i => i.id !== id));
      toast.success("Item deleted from menu");
    }
  };

  const toggleAvailability = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newStatus = !item.availability;
        toast.success(`${item.name} is now ${newStatus ? 'Available' : 'Unavailable'}`);
        return { ...item, availability: newStatus };
      }
      return item;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setItems(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...formData } as FoodItem : item));
      toast.success("Item updated successfully");
    } else {
      const newItem: FoodItem = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
      } as FoodItem;
      setItems(prev => [...prev, newItem]);
      toast.success("New item added to menu");
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-12 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
           <h2 className="text-4xl font-black text-gray-900 tracking-tighter">Kitchen Inventory</h2>
           <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Update prices, availability and items</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center space-x-3 bg-gray-900 text-white px-10 py-5 rounded-3xl font-black hover:bg-black transition-all shadow-xl active:scale-95"
        >
          <Plus className="h-6 w-6" />
          <span>Add Food Item</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group">
            <div className="relative aspect-[16/10] overflow-hidden m-3 rounded-[1.8rem]">
               <img src={item.imageURL} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
               <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-brand-600 shadow-xl">₹{item.price}</span>
               </div>
            </div>
            <div className="p-8 pt-2">
              <h3 className="font-black text-xl text-gray-900 mb-2">{item.name}</h3>
              <p className="text-gray-400 text-sm font-medium line-clamp-2 mb-8 leading-relaxed">{item.description}</p>
              
              <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                <div className="flex space-x-3">
                  <button 
                    onClick={() => openEditModal(item)}
                    className="p-3 bg-gray-50 text-gray-400 hover:bg-brand-500 hover:text-white rounded-2xl transition-all shadow-sm"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-3 bg-gray-50 text-gray-400 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div 
                  onClick={() => toggleAvailability(item.id)}
                  className="flex items-center space-x-3 group/toggle cursor-pointer"
                >
                   <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${item.availability ? 'text-brand-500' : 'text-gray-300'}`}>
                     {item.availability ? 'Available' : 'Sold Out'}
                   </span>
                   <div className={`w-12 h-6 rounded-full relative shadow-inner p-1 transition-colors ${item.availability ? 'bg-brand-500' : 'bg-gray-200'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${item.availability ? 'right-1' : 'left-1'}`}></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSubmit} className="bg-white w-full max-w-2xl rounded-[3rem] p-12 space-y-10 shadow-2xl animate-scale-up my-auto">
            <div className="space-y-2">
               <h3 className="text-4xl font-black text-gray-900 tracking-tighter">{editingItem ? 'Edit Dish' : 'New Creation'}</h3>
               <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Update dish details and menu status</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Dish Title</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold" 
                  placeholder="E.g. Royal Biryani" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Menu Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as FoodCategory})}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold appearance-none"
                >
                  <option value="Biryani">Biryani</option>
                  <option value="Meals">Meals</option>
                  <option value="Starters">Starters</option>
                  <option value="Drinks">Drinks</option>
                  <option value="Desserts">Desserts</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Pricing (₹)</label>
                <input 
                  type="number" 
                  required
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold" 
                  placeholder="299" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Image URL</label>
                <input 
                  type="text" 
                  required
                  value={formData.imageURL}
                  onChange={e => setFormData({...formData, imageURL: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold" 
                  placeholder="https://..." 
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Dish Description</label>
                <textarea 
                  rows={3} 
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-[1.5rem] py-5 px-6 focus:ring-4 focus:ring-brand-500/10 font-bold resize-none" 
                  placeholder="What makes this dish special?"
                ></textarea>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-5 bg-gray-100 rounded-3xl font-black text-gray-500 hover:bg-gray-200 transition active:scale-95">Discard</button>
              <button type="submit" className="flex-1 py-5 bg-brand-500 text-white rounded-3xl font-black shadow-2xl shadow-brand-100 hover:bg-brand-600 transition active:scale-95">
                {editingItem ? 'Update Item' : 'Confirm & Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const sidebarLinks = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Inventory', path: '/admin/menu', icon: Utensils },
    { label: 'Orders', path: '/admin/orders', icon: ClipboardList },
    { label: 'Messages', path: '/admin/enquiries', icon: MessageSquare },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-16">
      {/* Dynamic Sidebar */}
      <aside className="w-full lg:w-72 space-y-3">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-gray-100 border border-gray-50 flex flex-col space-y-2">
          <p className="px-4 pb-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50 mb-2">Management Panel</p>
          {sidebarLinks.map(link => {
            const active = currentPath === link.path;
            return (
              <Link 
                key={link.path}
                to={link.path} 
                className={`flex items-center space-x-4 p-4 rounded-2xl font-black text-sm transition-all duration-300 ${
                  active 
                  ? 'bg-gray-900 text-white shadow-xl shadow-gray-200 scale-105' 
                  : 'text-gray-400 hover:bg-brand-50 hover:text-brand-600'
                }`}
              >
                <link.icon className={`h-5 w-5 ${active ? 'text-brand-500' : ''}`} />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </div>
        
        <div className="bg-brand-500 p-8 rounded-[2.5rem] text-white space-y-4 shadow-xl shadow-brand-100">
           <h4 className="font-black text-lg leading-tight">Need technical help?</h4>
           <p className="text-sm font-bold opacity-80 leading-relaxed">Contact your system administrator for backend access or server logs.</p>
           <button className="bg-white text-brand-600 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest w-full hover:bg-brand-50 transition active:scale-95">Open Support</button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <div className="flex-grow min-w-0">
        <Routes>
          <Route path="/" element={<AdminOverview />} />
          <Route path="/menu" element={<ManageMenu />} />
          <Route path="/orders" element={<div className="bg-white p-20 rounded-[3rem] shadow-sm border border-gray-50 text-center space-y-6">
            <ClipboardList className="h-16 w-16 text-gray-100 mx-auto" />
            <div className="space-y-1">
               <h3 className="text-2xl font-black text-gray-900">Order Management</h3>
               <p className="text-gray-400 font-medium max-w-xs mx-auto">Track all incoming deliveries, update statuses and manage customer fulfillment.</p>
            </div>
          </div>} />
          <Route path="/enquiries" element={<div className="bg-white p-20 rounded-[3rem] shadow-sm border border-gray-50 text-center space-y-6">
            <MessageSquare className="h-16 w-16 text-gray-100 mx-auto" />
            <div className="space-y-1">
               <h3 className="text-2xl font-black text-gray-900">Inbound Messages</h3>
               <p className="text-gray-400 font-medium max-w-xs mx-auto">Respond to customer enquiries, catering requests and general feedback.</p>
            </div>
          </div>} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
