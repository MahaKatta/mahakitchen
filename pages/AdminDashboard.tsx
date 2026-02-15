
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Plus, Edit, Trash2, LayoutDashboard, Utensils, ClipboardList, MessageSquare, Users, Check, X, ArrowUpRight, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { FoodItem, FoodCategory } from '../types';
import { db } from '../firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const AdminOverview = () => (
  <div className="space-y-12 animate-slide-up">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
       <div className="space-y-1">
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter">General Overview</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Real-time statistics for Maha Kitchen</p>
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
  </div>
);

const ManageMenu = () => {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    const q = collection(db, "menu");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const menuData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as FoodItem[];
      setItems(menuData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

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

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await deleteDoc(doc(db, "menu", id));
      toast.success("Item deleted from menu");
    }
  };

  const toggleAvailability = async (item: FoodItem) => {
    const itemRef = doc(db, "menu", item.id);
    await updateDoc(itemRef, { availability: !item.availability });
    toast.success(`${item.name} status updated`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        const itemRef = doc(db, "menu", editingItem.id);
        await updateDoc(itemRef, formData);
        toast.success("Item updated successfully");
      } else {
        await addDoc(collection(db, "menu"), formData);
        toast.success("New item added to menu");
      }
      setShowModal(false);
    } catch (error) {
      toast.error("Error saving item");
    }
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

      {loading ? (
        <div className="py-20 flex justify-center"><div className="w-10 h-10 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin"></div></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="relative aspect-[16/10] overflow-hidden m-3 rounded-[1.8rem]">
                 <img src={item.imageURL} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
              </div>
              <div className="p-8 pt-2">
                <h3 className="font-black text-xl text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-400 text-sm font-medium line-clamp-2 mb-8 leading-relaxed">₹{item.price} • {item.category}</p>
                <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                  <div className="flex space-x-3">
                    <button onClick={() => openEditModal(item)} className="p-3 bg-gray-50 text-gray-400 hover:bg-brand-500 hover:text-white rounded-2xl transition-all"><Edit className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-3 bg-gray-50 text-gray-400 hover:bg-red-500 hover:text-white rounded-2xl transition-all"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <div onClick={() => toggleAvailability(item)} className="flex items-center space-x-3 cursor-pointer">
                     <span className={`text-[10px] font-black uppercase ${item.availability ? 'text-brand-500' : 'text-gray-300'}`}>{item.availability ? 'Available' : 'Sold Out'}</span>
                     <div className={`w-12 h-6 rounded-full relative p-1 transition-colors ${item.availability ? 'bg-brand-500' : 'bg-gray-200'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${item.availability ? 'right-1' : 'left-1'}`}></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white w-full max-w-2xl rounded-[3rem] p-12 space-y-10 shadow-2xl animate-scale-up">
            <h3 className="text-4xl font-black text-gray-900 tracking-tighter">{editingItem ? 'Edit Dish' : 'New Creation'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Dish Title" className="w-full bg-gray-50 rounded-2xl py-4 px-6" />
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as FoodCategory})} className="w-full bg-gray-50 rounded-2xl py-4 px-6">
                <option value="Biryani">Biryani</option><option value="Meals">Meals</option><option value="Starters">Starters</option><option value="Drinks">Drinks</option><option value="Desserts">Desserts</option>
              </select>
              <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} placeholder="Price" className="w-full bg-gray-50 rounded-2xl py-4 px-6" />
              <input type="text" required value={formData.imageURL} onChange={e => setFormData({...formData, imageURL: e.target.value})} placeholder="Image URL" className="w-full bg-gray-50 rounded-2xl py-4 px-6" />
              <textarea rows={3} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Description" className="md:col-span-2 w-full bg-gray-50 rounded-2xl py-4 px-6 resize-none"></textarea>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 bg-gray-100 rounded-2xl font-black">Cancel</button>
              <button type="submit" className="flex-1 py-4 bg-brand-500 text-white rounded-2xl font-black">Save Dish</button>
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
      <aside className="w-full lg:w-72 space-y-3">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col space-y-2">
          {sidebarLinks.map(link => (
            <Link key={link.path} to={link.path} className={`flex items-center space-x-4 p-4 rounded-2xl font-black text-sm transition-all ${currentPath === link.path ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-brand-50'}`}>
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </aside>
      <div className="flex-grow min-w-0">
        <Routes>
          <Route path="/" element={<AdminOverview />} />
          <Route path="/menu" element={<ManageMenu />} />
          <Route path="/orders" element={<div className="bg-white p-20 rounded-[3rem] text-center">Live Order Management Interface</div>} />
          <Route path="/enquiries" element={<div className="bg-white p-20 rounded-[3rem] text-center">Customer Messages Dashboard</div>} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
