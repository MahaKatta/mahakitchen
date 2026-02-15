
import React from 'react';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { OrderStatus } from '../types';

const OrderTracking: React.FC = () => {
  // Mock recent order
  const mockOrder = {
    id: 'ORD48291',
    status: 'Preparing' as OrderStatus,
    timestamp: 'Today, 12:30 PM',
    items: [
      { name: 'Chicken Biryani', qty: 1, price: 280 },
      { name: 'Mango Lassi', qty: 2, price: 160 },
    ],
    total: 440
  };

  const steps = [
    { label: 'Confirmed', icon: CheckCircle, active: true, completed: true },
    // Fix: Simplified the completed logic to avoid redundant and impossible comparisons
    { label: 'Preparing', icon: Clock, active: mockOrder.status === 'Preparing', completed: mockOrder.status === 'Out for delivery' || mockOrder.status === 'Delivered' },
    { label: 'Out for delivery', icon: Truck, active: mockOrder.status === 'Out for delivery', completed: mockOrder.status === 'Delivered' },
    { label: 'Delivered', icon: Package, active: mockOrder.status === 'Delivered', completed: mockOrder.status === 'Delivered' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      <h1 className="text-3xl font-black text-gray-800">My Orders</h1>

      {/* Active Order Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
        <div className="bg-orange-500 p-6 text-white flex justify-between items-center">
          <div>
            <p className="text-orange-100 text-xs font-bold uppercase tracking-wider">Current Order</p>
            <h3 className="text-2xl font-black">{mockOrder.id}</h3>
          </div>
          <div className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm text-sm font-bold">
            Expected in 30 mins
          </div>
        </div>

        <div className="p-8">
          {/* Progress Tracker */}
          <div className="flex justify-between items-start relative mb-12">
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-100 -z-10"></div>
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex flex-col items-center space-y-2 text-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
                    step.active ? 'bg-orange-500 text-white border-orange-200 scale-110' : 
                    step.completed ? 'bg-green-500 text-white border-green-100' : 'bg-gray-100 text-gray-400 border-white'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`text-xs font-bold ${step.active ? 'text-orange-600' : step.completed ? 'text-green-600' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="space-y-4 pt-6 border-t border-gray-50">
            <h4 className="font-bold text-gray-800">Order Items</h4>
            {mockOrder.items.map((item, i) => (
              <div key={i} className="flex justify-between text-gray-600 text-sm">
                <span>{item.qty}x {item.name}</span>
                <span className="font-medium text-gray-900">₹{item.price}</span>
              </div>
            ))}
            <div className="flex justify-between font-black text-lg text-gray-800 pt-2">
              <span>Total Paid</span>
              <span className="text-orange-600">₹{mockOrder.total}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Past Orders</h2>
        <p className="text-gray-400 text-center py-8">No past orders found.</p>
      </div>
    </div>
  );
};

export default OrderTracking;
