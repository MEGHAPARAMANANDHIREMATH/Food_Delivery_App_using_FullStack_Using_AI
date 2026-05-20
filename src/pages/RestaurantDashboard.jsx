import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ClipboardList, 
  DollarSign, 
  Clock, 
  Star, 
  LogOut, 
  Plus, 
  Settings,
  Bell,
  Check,
  AlertCircle,
  X,
  Edit2,
  Trash2
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function RestaurantDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  const [restaurantName] = useState(localStorage.getItem('registered_name') || 'The Burger Loft');
  const restaurantId = 1; // Fixed context for MVP

  // --- MENU MANAGEMENT STATE ---
  const [menuItems, setMenuItems] = useState([]);
  const [isMenuLoading, setIsMenuLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [editingItemId, setEditingItemId] = useState(null);
  
  // Form State
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formProcessing, setFormProcessing] = useState(false);

  // Fetch Menu Items and Orders on mount or tab change
  useEffect(() => {
    if (activeTab === 'menu') {
      fetchMenu();
    } else if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    try {
      setIsOrdersLoading(true);
      const res = await apiFetch(`/api/restaurants/${restaurantId}/orders`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setIsOrdersLoading(false);
    }
  };

  const fetchMenu = async () => {
    try {
      setIsMenuLoading(true);
      const res = await apiFetch(`/api/restaurants/${restaurantId}/menu`);
      if (res.ok) {
        const data = await res.json();
        setMenuItems(data);
      }
    } catch (err) {
      console.error("Failed to fetch menu:", err);
    } finally {
      setIsMenuLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('biteswift_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('registered_name');
    localStorage.removeItem('registered_email');
    localStorage.removeItem('biteswift_cart');
    navigate('/');
  };

  const updateOrderStatus = async (orderId, nextStatus) => {
    try {
      const res = await apiFetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        const updatedOrder = await res.json();
        setOrders(orders.map(order => order.id === orderId ? updatedOrder : order));
      }
    } catch (err) {
      console.error("Error updating order status:", err);
    }
  };

  // --- CRUD ACTIONS ---

  const openAddModal = () => {
    setModalMode('add');
    setFormName('');
    setFormDescription('');
    setFormPrice('');
    setEditingItemId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setModalMode('edit');
    setFormName(item.name);
    setFormDescription(item.description);
    setFormPrice(item.price.toString());
    setEditingItemId(item.id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormProcessing(false);
  };

  const handleSaveMenu = async (e) => {
    e.preventDefault();
    setFormProcessing(true);

    const payload = {
      name: formName,
      description: formDescription,
      price: parseFloat(formPrice),
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400' // mock default
    };

    try {
      if (modalMode === 'add') {
        payload.restaurant_id = restaurantId;
        const res = await apiFetch('/api/menu', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const newItem = await res.json();
          setMenuItems([...menuItems, newItem]);
          closeModal();
        }
      } else if (modalMode === 'edit') {
        const res = await apiFetch(`/api/menu/${editingItemId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const updatedItem = await res.json();
          setMenuItems(menuItems.map(item => item.id === editingItemId ? updatedItem : item));
          closeModal();
        }
      }
    } catch (err) {
      console.error("Error saving menu item:", err);
    } finally {
      setFormProcessing(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;

    try {
      const res = await apiFetch(`/api/menu/${itemId}`, {
        method: 'DELETE'
      });
      if (res.ok || res.status === 204) {
        setMenuItems(menuItems.filter(item => item.id !== itemId));
      }
    } catch (err) {
      console.error("Error deleting menu item:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col relative animate-fadeIn">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white px-4 lg:px-8 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="bg-brand-accent text-white font-black text-xl p-2 rounded-xl shadow-md">BS</span>
            <span className="font-extrabold text-xl tracking-tight text-white hidden sm:inline">
              Bite<span className="text-brand-accent">Swift</span> Partner
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-md ${
                isOpen ? 'bg-emerald-500 hover:bg-emerald-600 ring-4 ring-emerald-950' : 'bg-rose-500 hover:bg-rose-600 ring-4 ring-rose-950'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full bg-white ${isOpen ? 'animate-pulse' : ''}`}></span>
              <span>{isOpen ? 'Store: OPEN' : 'Store: CLOSED'}</span>
            </button>

            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-brand-accent rounded-full"></span>
            </button>

            <div className="flex items-center gap-2 border-l border-slate-700 pl-4">
              <div className="w-10 h-10 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold shadow-inner">
                {restaurantName.charAt(0)}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs text-slate-400 font-medium">Merchant Portal</p>
                <p className="text-sm font-bold text-white leading-tight">{restaurantName}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-8 py-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">Manage Your Business</h1>
            <p className="text-sm text-slate-500 font-medium">Overview, live orders, menu control, and partner analytics.</p>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <section className="border-b border-slate-200 flex gap-6">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`pb-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'orders' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Live Orders Queue
          </button>
          <button 
            onClick={() => setActiveTab('menu')}
            className={`pb-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'menu' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Menu Management
          </button>
        </section>

        {/* Dynamic Tab Content */}
        {activeTab === 'orders' ? (
          <div className="space-y-6 animate-fadeIn">
            {isOrdersLoading ? (
               <div className="text-center py-12 text-slate-400 font-bold">Loading incoming orders...</div>
            ) : orders.length === 0 ? (
               <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 text-center space-y-3">
                 <AlertCircle size={40} className="mx-auto text-slate-300" />
                 <p className="text-slate-500 font-bold">No active orders right now.</p>
                 <p className="text-xs text-slate-400">New customer orders will appear here automatically.</p>
               </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map((order) => (
                  <div key={order.id} className={`bg-white rounded-3xl border shadow-sm p-6 flex flex-col justify-between space-y-5 transition-all duration-300 border-l-4 ${
                    order.status === 'Placed' || order.status === 'Pending' 
                      ? 'border-l-brand-accent' 
                      : order.status === 'Preparing'
                      ? 'border-l-blue-500'
                      : 'border-l-emerald-500'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs text-slate-400 font-bold uppercase">{order.created_at}</span>
                        <h4 className="text-lg font-black text-slate-800">#BS-00{order.id}</h4>
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        order.status === 'Placed' || order.status === 'Pending' 
                          ? 'bg-brand-100 text-brand-700' 
                          : order.status === 'Preparing'
                          ? 'bg-blue-100 text-blue-700'
                          : order.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm font-bold text-slate-700">{order.customer_name}</p>
                      <ul className="text-sm font-medium text-slate-600 list-disc list-inside">
                        {order.items.map((item) => <li key={item.id}>{item.quantity}x {item.name}</li>)}
                      </ul>
                    </div>
                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">Total</p>
                        <p className="text-lg font-extrabold text-slate-900">${order.total_cost.toFixed(2)}</p>
                      </div>
                      <div className="flex gap-2">
                        {order.status === 'Placed' || order.status === 'Pending' ? (
                          <>
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'Preparing')}
                              className="bg-brand-accent hover:bg-brand-accentHover text-white text-xs font-bold px-4 py-2 rounded-xl transition-all"
                            >
                              Accept
                            </button>
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'Rejected')}
                              className="bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-bold px-4 py-2 rounded-xl transition-all"
                            >
                              Reject
                            </button>
                          </>
                        ) : order.status === 'Preparing' ? (
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'Ready')}
                            className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all"
                          >
                            Mark Ready
                          </button>
                        ) : order.status === 'Ready' ? (
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'Completed')}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1"
                          >
                            <Check size={14} /> Dispatch
                          </button>
                        ) : (
                           <span className="text-xs font-bold text-slate-400 py-2 uppercase">Archived</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white p-6 md:p-12 rounded-3xl border border-slate-100 shadow-sm space-y-8 animate-fadeIn">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Inventory & Catalog</h3>
                <p className="text-slate-500 text-sm">Configure your active restaurant dishes and categories.</p>
              </div>
              <button 
                onClick={openAddModal}
                className="bg-brand-accent hover:bg-brand-accentHover text-white font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 text-sm transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              >
                <Plus size={18} /> Add New Dish
              </button>
            </div>

            {/* Menu Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-max">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold text-xs uppercase tracking-wider">
                    <th className="py-4 px-2">Dish</th>
                    <th className="py-4 px-2">Description / Category</th>
                    <th className="py-4 px-2">Price</th>
                    <th className="py-4 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                  {isMenuLoading ? (
                    <tr>
                      <td colSpan="4" className="py-12 text-center text-slate-400">Loading menu data...</td>
                    </tr>
                  ) : menuItems.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="py-12 text-center text-slate-400">No items in your menu. Click 'Add New Dish' to start.</td>
                    </tr>
                  ) : (
                    menuItems.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="py-4 px-2 flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover border border-slate-200" />
                          <span className="font-bold text-slate-900">{item.name}</span>
                        </td>
                        <td className="py-4 px-2 text-slate-500 max-w-[200px] truncate" title={item.description}>
                          {item.description}
                        </td>
                        <td className="py-4 px-2 text-brand-accent font-extrabold">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="py-4 px-2 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => openEditModal(item)}
                              className="p-2 text-slate-400 hover:text-brand-accent bg-white rounded-lg border border-slate-200 hover:border-brand-200 shadow-sm transition-all"
                              title="Edit item"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteItem(item.id)}
                              className="p-2 text-slate-400 hover:text-rose-500 bg-white rounded-lg border border-slate-200 hover:border-rose-200 shadow-sm transition-all"
                              title="Delete item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* --- ADD/EDIT MODAL OVERLAY --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-scaleUp">
            
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-black text-slate-900">
                {modalMode === 'add' ? 'Create Menu Item' : 'Edit Dish Details'}
              </h3>
              <button onClick={closeModal} className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-200 transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveMenu} className="p-6 space-y-5">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Dish Name</label>
                <input 
                  type="text" 
                  required
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="e.g. Classic Margherita Pizza"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-brand-accent text-slate-800 outline-none text-sm font-bold p-3 rounded-xl transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0"
                    required
                    value={formPrice}
                    onChange={e => setFormPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-brand-accent text-slate-800 outline-none text-sm font-bold p-3 pl-8 rounded-xl transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description & Category</label>
                <textarea 
                  required
                  rows="3"
                  value={formDescription}
                  onChange={e => setFormDescription(e.target.value)}
                  placeholder="Describe the dish ingredients and its culinary category..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-brand-accent text-slate-800 outline-none text-sm font-medium p-3 rounded-xl transition-colors resize-none"
                ></textarea>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-3 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={formProcessing}
                  className="flex-1 bg-brand-accent hover:bg-brand-accentHover text-white font-bold py-3 rounded-xl transition-all shadow-md disabled:opacity-50"
                >
                  {formProcessing ? 'Saving...' : 'Save Dish'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
