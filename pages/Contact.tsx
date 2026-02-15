
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Enquiry sent! We'll get back to you soon.");
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 space-y-12 animate-fadeIn">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-gray-800">Get in Touch</h1>
        <p className="text-gray-500 max-w-xl mx-auto">Have questions about our menu or catering? We're here to help!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Contact Details</h2>
            
            <div className="flex items-center space-x-4">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Phone</p>
                <p className="font-bold text-gray-800">9491541348</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Email</p>
                <p className="font-bold text-gray-800">mahakitchen485@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Address</p>
                <p className="font-bold text-gray-800">Main Road, Food Street, City</p>
              </div>
            </div>
          </div>

          <div className="h-64 rounded-2xl bg-gray-200 overflow-hidden relative grayscale">
             <div className="absolute inset-0 flex items-center justify-center font-bold text-gray-400 uppercase tracking-widest">Map View</div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send an Enquiry</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Your Name</label>
              <input 
                required
                type="text" 
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                className="w-full bg-gray-100 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-orange-500 transition" 
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Phone Number</label>
              <input 
                required
                type="tel" 
                value={form.phone}
                onChange={e => setForm({...form, phone: e.target.value})}
                className="w-full bg-gray-100 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-orange-500 transition" 
                placeholder="10 digit mobile number"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Message</label>
              <textarea 
                required
                rows={4}
                value={form.message}
                onChange={e => setForm({...form, message: e.target.value})}
                className="w-full bg-gray-100 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-orange-500 transition resize-none" 
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full flex items-center justify-center space-x-2 bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition shadow-lg"
            >
              <span>Send Message</span>
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
