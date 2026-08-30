import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Product, Document, AuditLog } from '../types';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileCheck,
  Package,
  TrendingUp,
  Lock,
  List,
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState<'verifications' | 'audit' | 'stats'>('verifications');

  // Admin Data State
  const [pendingProducts, setPendingProducts] = useState<Product[]>([]);
  const [pendingDocs, setPendingDocs] = useState<Document[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    if (user?.role === 'ADMIN' && token) {
      fetchAdminData();
    }
  }, [user, token]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };

      const [pendingRes, auditRes, statsRes] = await Promise.all([
        fetch('/api/admin/pending', { headers }),
        fetch('/api/admin/audit-logs', { headers }),
        fetch('/api/admin/stats', { headers }),
      ]);

      const pendingData = await pendingRes.json();
      const auditData = await auditRes.json();
      const statsData = await statsRes.json();

      if (pendingData.success) {
        setPendingProducts(pendingData.data.products || []);
        setPendingDocs(pendingData.data.documents || []);
      }
      if (auditData.success) setAuditLogs(auditData.data || []);
      if (statsData.success) setStats(statsData.data || null);
    } catch (e) {
      console.error('Failed to fetch admin dashboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyProduct = async (productId: string, status: 'VERIFIED' | 'REJECTED') => {
    setActionMsg('');
    try {
      const res = await fetch(`/api/admin/verify-product/${productId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, reviewerNote: `Audited by Admin ${user?.name}` }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMsg(`Product status updated to ${status}!`);
        fetchAdminData();
      }
    } catch (e) {
      console.error('Verify product error:', e);
    }
  };

  const handleVerifyDocument = async (docId: string, status: 'APPROVED' | 'REJECTED') => {
    setActionMsg('');
    try {
      const res = await fetch(`/api/admin/verify-document/${docId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, reviewerNote: `Audited by Admin ${user?.name}` }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMsg(`Document status updated to ${status}!`);
        fetchAdminData();
      }
    } catch (e) {
      console.error('Verify document error:', e);
    }
  };

  if (user?.role !== 'ADMIN') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <Lock className="w-12 h-12 text-purple-600 mx-auto" />
        <h2 className="text-xl font-bold text-stone-900">Admin Access Required</h2>
        <p className="text-xs text-stone-500">
          Use the top demo role bar to switch your active view to <span className="font-bold text-purple-700">Admin</span> to inspect the moderation queue.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-purple-950 via-stone-900 to-purple-900 text-white rounded-3xl p-6 sm:p-10 border border-purple-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold text-purple-300 uppercase tracking-widest bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
            Platform Trust & Moderation Console
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2">
            Verification & Governance Lead
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            Review submitted rural product listings, audit FSSAI/Artisan certificates, approve QR authenticity marks, and inspect security audit logs.
          </p>
        </div>
      </div>

      {/* Metrics Bar */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-stone-400">Total GMV Volume</span>
            <p className="text-2xl font-black text-emerald-600">₹{stats.totalGmv}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-stone-400">Total Products</span>
            <p className="text-2xl font-black text-stone-900">{stats.totalProducts}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-stone-400">Verified Products</span>
            <p className="text-2xl font-black text-emerald-700">{stats.verifiedProducts}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-1">
            <span className="text-xs font-bold text-stone-400">Pending Verification</span>
            <p className="text-2xl font-black text-amber-600">{stats.pendingVerifications}</p>
          </div>
        </div>
      )}

      {/* Action Notification */}
      {actionMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{actionMsg}</span>
        </div>
      )}

      {/* Tabs Bar */}
      <div className="flex border-b border-stone-200 gap-6">
        <button
          onClick={() => setActiveTab('verifications')}
          className={`pb-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${
            activeTab === 'verifications'
              ? 'border-purple-600 text-purple-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-purple-600" /> Pending Moderation Queue ({pendingProducts.length + pendingDocs.length})
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`pb-3 text-sm font-bold transition border-b-2 flex items-center gap-2 ${
            activeTab === 'audit'
              ? 'border-purple-600 text-purple-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <List className="w-4 h-4 text-amber-600" /> Platform Security Audit Logs ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Verifications Queue */}
      {activeTab === 'verifications' && (
        <div className="space-y-8">
          
          {/* Pending Products */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <Package className="w-5 h-5 text-amber-600" /> Pending Product Listings ({pendingProducts.length})
            </h3>

            {pendingProducts.length === 0 ? (
              <p className="text-xs text-stone-400 italic py-4">No pending product verifications in queue!</p>
            ) : (
              <div className="space-y-3">
                {pendingProducts.map((p) => (
                  <div key={p.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={p.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
                        alt={p.title}
                        className="w-20 h-20 object-cover rounded-xl border border-stone-300 shrink-0 shadow-sm"
                      />
                      <div className="space-y-1 text-xs">
                        <span className="font-bold text-stone-900 text-sm">{p.title}</span>
                        <p className="text-stone-500 font-medium">
                          Category: {p.category} | Price: ₹{p.price} | Origin: {p.originVillage}, {p.originDistrict}
                        </p>
                        {p.description && (
                          <p className="text-stone-600 line-clamp-2 mt-0.5">{p.description}</p>
                        )}
                        {p.entrepreneur && (
                          <p className="text-emerald-700 font-semibold">Producer: {p.entrepreneur.businessName}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleVerifyProduct(p.id, 'VERIFIED')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve & QR Mark
                      </button>
                      <button
                        onClick={() => handleVerifyProduct(p.id, 'REJECTED')}
                        className="px-3 py-2 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs rounded-xl transition flex items-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Proof Documents */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" /> Pending Verification Documents ({pendingDocs.length})
            </h3>

            {pendingDocs.length === 0 ? (
              <p className="text-xs text-stone-400 italic py-4">No pending proof documents in queue!</p>
            ) : (
              <div className="space-y-3">
                {pendingDocs.map((d) => (
                  <div key={d.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1 text-xs">
                      <span className="font-bold text-stone-900">{d.fileName}</span>
                      <p className="text-stone-500">Document Type: <span className="font-bold">{d.type}</span></p>
                      {d.owner && <p className="text-purple-700 font-medium">Uploaded by: {d.owner.name} ({d.owner.email})</p>}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleVerifyDocument(d.id, 'APPROVED')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve Proof
                      </button>
                      <button
                        onClick={() => handleVerifyDocument(d.id, 'REJECTED')}
                        className="px-3 py-2 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs rounded-xl transition flex items-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* Tab 2: Security Audit Logs */}
      {activeTab === 'audit' && (
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-stone-900 text-base">Platform Security & Domain Audit Log</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-100 text-stone-600 font-bold border-b border-stone-200">
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Actor</th>
                  <th className="p-3">Action</th>
                  <th className="p-3">Target Entity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-stone-50">
                    <td className="p-3 font-mono text-stone-400">{new Date(log.timestamp).toLocaleString()}</td>
                    <td className="p-3 font-bold text-stone-900">{log.actor?.name || log.actorId}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded font-mono font-bold bg-amber-100 text-amber-900">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3">{log.entityType} ({log.entityId.substring(0, 8)})</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
