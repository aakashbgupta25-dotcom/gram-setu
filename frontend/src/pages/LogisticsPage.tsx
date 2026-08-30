import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shipment } from '../types';
import {
  Truck,
  Package,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Building2,
  User,
} from 'lucide-react';

export const LogisticsPage: React.FC = () => {
  const { user, token } = useAuth();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(true);

  // Status update form for Logistics Partner / Admin
  const [newStatus, setNewStatus] = useState<string>('IN_TRANSIT');
  const [locationStr, setLocationStr] = useState('Satara-Pune Express Highway');
  const [driverNote, setDriverNote] = useState('En route to regional distribution center.');
  const [updateMsg, setUpdateMsg] = useState('');

  const milestoneSteps = [
    { key: 'PICKUP_REQUESTED', label: 'Pickup Requested' },
    { key: 'PARTNER_ASSIGNED', label: 'Partner Assigned' },
    { key: 'IN_TRANSIT', label: 'In Transit' },
    { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
    { key: 'DELIVERED', label: 'Delivered' },
  ];

  useEffect(() => {
    fetchShipments();
  }, [user]);

  const fetchShipments = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/shipments', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await response.json();
      if (data.success) {
        let filtered = data.data as Shipment[];

        // Role-based filtering
        if (user?.role === 'CUSTOMER') {
          filtered = filtered.filter((s: any) => s.order?.customerId === user.id);
        } else if (user?.role === 'ENTREPRENEUR' && user.entrepreneurProfile?.id) {
          const profileId = user.entrepreneurProfile.id;
          filtered = filtered.filter((s: any) =>
            s.order?.items?.some((i: any) => i.product?.entrepreneurId === profileId)
          );
        }

        setShipments(filtered);
        if (filtered.length > 0) {
          setSelectedShipment(filtered[0]);
        } else {
          setSelectedShipment(null);
        }
      }
    } catch (e) {
      console.error('Failed to fetch logistics shipments:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShipment) return;
    setUpdateMsg('');

    try {
      const res = await fetch(`/api/shipments/${selectedShipment.id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          trackingStatus: newStatus,
          location: locationStr,
          note: driverNote,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Status update failed.');

      setUpdateMsg('Shipment milestone updated successfully!');
      fetchShipments();
    } catch (err: any) {
      setUpdateMsg(`Error: ${err.message}`);
    }
  };

  const getStepIndex = (statusStr: string) => {
    const idx = milestoneSteps.findIndex((s) => s.key === statusStr);
    return idx >= 0 ? idx : 0;
  };

  const roleTitle = user?.role === 'CUSTOMER'
    ? 'My Orders Delivery Tracker'
    : user?.role === 'ENTREPRENEUR'
    ? 'My Product Village Pickups'
    : 'Logistics Driver Console';

  const roleDesc = user?.role === 'CUSTOMER'
    ? 'Track real-time last-mile delivery milestones for your purchased Maharashtra products.'
    : user?.role === 'ENTREPRENEUR'
    ? 'Track pickup status from your village SHG to distribution hubs.'
    : 'Driver console for accepting pickup requests and updating transit status.';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-stone-900 to-blue-900 text-white rounded-3xl p-6 sm:p-10 border border-blue-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest bg-blue-950 px-2.5 py-1 rounded border border-blue-800">
            Last-Mile Logistics Engine
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2">
            {roleTitle}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            {roleDesc}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Role-Filtered Active Shipments List */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" /> Active Delivery Orders ({shipments.length})
          </h3>

          {loading ? (
            <div className="py-8 text-center text-xs text-stone-400">Loading delivery records...</div>
          ) : shipments.length === 0 ? (
            <div className="p-8 text-center text-stone-400 text-xs">
              {user?.role === 'CUSTOMER'
                ? 'You have not placed any orders yet. Visit the marketplace to place an order!'
                : user?.role === 'ENTREPRENEUR'
                ? 'No pending product pickups scheduled yet.'
                : 'No active shipment records found.'}
            </div>
          ) : (
            <div className="space-y-3">
              {shipments.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedShipment(s)}
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    selectedShipment?.id === s.id
                      ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                      : 'border-stone-200 hover:border-stone-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-stone-800">Order #{s.orderId.substring(0, 8)}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-100 text-blue-800">
                      {s.trackingStatus}
                    </span>
                  </div>

                  {/* Customer Name & Contact */}
                  <div className="mt-2 text-xs font-bold text-stone-900 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Customer: {s.order?.recipientName || s.order?.customer?.name || 'Rahul Sharma'}</span>
                    {s.order?.recipientPhone && (
                      <span className="text-[10px] text-stone-500 font-normal">({s.order.recipientPhone})</span>
                    )}
                  </div>

                  {/* Ordered Products summary */}
                  {s.order?.items && s.order.items.length > 0 && (
                    <div className="mt-1.5 space-y-1">
                      {s.order.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-[11px] text-stone-700 bg-stone-50 px-2 py-1 rounded-lg border border-stone-100">
                          {item.product?.imageUrl && (
                            <img src={item.product.imageUrl} alt="" className="w-5 h-5 object-cover rounded shrink-0" />
                          )}
                          <span className="font-semibold truncate">{item.product?.title || 'Product'}</span>
                          <span className="font-extrabold text-blue-700 ml-auto">x{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-stone-600 mt-2 font-medium">
                    Route: <span className="font-bold">{s.originDistrict}</span> → <span className="font-bold">{s.destinationDistrict}</span>
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">Est. Delivery: {s.estimatedDelivery}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Selected Shipment Timeline & Logistics Controls */}
        <div className="lg:col-span-7 space-y-6">
          
          {!selectedShipment ? (
            <div className="bg-white p-12 rounded-2xl border border-stone-200 text-center text-stone-400 text-xs">
              Select an order shipment on the left to view milestone history.
            </div>
          ) : (
            <>
              {/* Timeline Header Card */}
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-stone-100 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Live Delivery Timeline
                    </span>
                    <h3 className="text-xl font-extrabold text-stone-900 mt-1">
                      Shipment #{selectedShipment.id.substring(0, 8)}
                    </h3>
                    <p className="text-xs text-stone-500">
                      Origin: <span className="font-bold text-stone-800">{selectedShipment.originDistrict}</span> | Destination: <span className="font-bold text-stone-800">{selectedShipment.destinationDistrict}</span>
                    </p>
                  </div>

                  <div className="text-right sm:text-right bg-stone-50 p-2.5 rounded-xl border border-stone-200 text-xs">
                    <span className="text-[10px] text-stone-400 font-semibold uppercase block">Est. Delivery</span>
                    <span className="font-extrabold text-stone-900">{selectedShipment.estimatedDelivery}</span>
                  </div>
                </div>

                {/* Customer Details Box */}
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 space-y-1.5 text-xs">
                  <h4 className="font-extrabold text-blue-950 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-blue-700" /> Customer & Delivery Contact Information
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-700 pt-1">
                    <div>
                      <span className="text-stone-400 font-medium">Customer Name: </span>
                      <span className="font-extrabold text-stone-900">
                        {selectedShipment.order?.recipientName || selectedShipment.order?.customer?.name || 'Rahul Sharma'}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-400 font-medium">Phone Number: </span>
                      <span className="font-bold text-stone-900">
                        {selectedShipment.order?.recipientPhone || selectedShipment.order?.customer?.phone || '+91 98190 77889'}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-stone-400 font-medium">Shipping Address: </span>
                      <span className="font-bold text-stone-900">
                        {selectedShipment.order?.shippingAddress || 'Flat 402, Sai Heights, Baner, Pune, Maharashtra - 411045'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Purchased Products Box */}
                {selectedShipment.order?.items && selectedShipment.order.items.length > 0 && (
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2.5 text-xs">
                    <h4 className="font-extrabold text-stone-900 flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-amber-700" /> Purchased Product Details ({selectedShipment.order.items.length})
                    </h4>
                    <div className="space-y-2">
                      {selectedShipment.order.items.map((item: any, idx: number) => (
                        <div key={idx} className="bg-white p-3 rounded-lg border border-stone-200 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.product?.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
                              alt={item.product?.title}
                              className="w-12 h-12 object-cover rounded-lg border border-stone-200"
                            />
                            <div>
                              <h5 className="font-bold text-stone-900">{item.product?.title || 'Rural Product'}</h5>
                              <p className="text-[11px] text-stone-500">
                                ₹{item.unitPrice || item.product?.price} per unit • Origin: {item.product?.originVillage || item.product?.originDistrict}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-[10px] text-stone-400 uppercase font-semibold block">Quantity</span>
                            <span className="font-extrabold text-amber-800 text-sm">{item.quantity} units</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Visual Milestone Step Bar */}
                <div className="relative border-t border-stone-200 pt-6">
                  <div className="grid grid-cols-5 gap-1 text-center">
                    {milestoneSteps.map((step, idx) => {
                      const currentIdx = getStepIndex(selectedShipment.trackingStatus);
                      const isDone = idx <= currentIdx;
                      return (
                        <div key={step.key} className="space-y-2">
                          <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center font-bold text-xs ${
                            isDone ? 'bg-blue-600 text-white shadow-md' : 'bg-stone-100 text-stone-400'
                          }`}>
                            {idx + 1}
                          </div>
                          <p className={`text-[10px] font-bold ${isDone ? 'text-blue-900' : 'text-stone-400'}`}>
                            {step.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Detailed Tracking Events History */}
                <div className="border-t border-stone-100 pt-4 space-y-3">
                  <h4 className="text-xs font-extrabold text-stone-900">Shipment Milestone Audit Log</h4>
                  {(() => {
                    let historyEvents: any[] = [];
                    try {
                      historyEvents = JSON.parse(selectedShipment.trackingHistory || '[]');
                    } catch (e) {
                      historyEvents = [];
                    }
                    return (
                      <div className="space-y-2 text-xs">
                        {historyEvents.map((evt: any, i: number) => (
                          <div key={i} className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-start gap-3">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-stone-900">{evt.status}</span>
                              <span className="text-[10px] text-stone-400 ml-2">{new Date(evt.timestamp).toLocaleString()}</span>
                              <p className="text-stone-600 font-medium">{evt.location} - {evt.note}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>

              </div>

              {/* Driver Control Panel (Only for LOGISTICS partner or ADMIN) */}
              {(user?.role === 'LOGISTICS' || user?.role === 'ADMIN') && (
                <div className="bg-gradient-to-br from-blue-900 to-stone-900 text-white p-6 rounded-2xl border border-blue-800 shadow-md space-y-4">
                  <h3 className="font-bold text-sm text-blue-200 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-400" /> Driver Milestone Update Console
                  </h3>

                  {updateMsg && (
                    <div className="p-2.5 bg-blue-950 border border-blue-700 rounded-lg text-xs text-blue-200">
                      {updateMsg}
                    </div>
                  )}

                  <form onSubmit={handleUpdateStatus} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-stone-300 mb-1">Update Milestone Status</label>
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 text-white rounded-xl"
                      >
                        <option value="PARTNER_ASSIGNED">Partner Assigned</option>
                        <option value="IN_TRANSIT">In Transit</option>
                        <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                        <option value="DELIVERED">Delivered</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-stone-300 mb-1">Current Hub / Location Tag</label>
                      <input
                        type="text"
                        value={locationStr}
                        onChange={(e) => setLocationStr(e.target.value)}
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 text-white rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-300 mb-1">Driver Note</label>
                      <input
                        type="text"
                        value={driverNote}
                        onChange={(e) => setDriverNote(e.target.value)}
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 text-white rounded-xl"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 font-bold text-white rounded-xl transition shadow"
                    >
                      Save Delivery Status Milestone
                    </button>
                  </form>
                </div>
              )}

            </>
          )}

        </div>

      </div>
    </div>
  );
};
