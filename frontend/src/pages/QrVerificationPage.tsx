import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Building2,
  Calendar,
  Award,
  ArrowLeft,
  Share2,
} from 'lucide-react';

export const QrVerificationPage: React.FC = () => {
  const { qrId } = useParams<{ qrId: string }>();
  const [certData, setCertData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (qrId) {
      fetchCertificate(qrId);
    }
  }, [qrId]);

  const fetchCertificate = async (idStr: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/verify/qr/${idStr}`);
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'QR Certificate not found or invalid.');
      }
      setCertData(data.data);
    } catch (err: any) {
      setError(err.message || 'Failed to verify QR certificate.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-stone-500 font-medium">
        Verifying GramSetu QR Authenticity Mark...
      </div>
    );
  }

  if (error || !certData) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-stone-900">Invalid QR Certificate</h2>
        <p className="text-xs text-stone-500 max-w-md mx-auto">{error}</p>
        <Link to="/marketplace" className="inline-block font-bold text-amber-700 underline text-xs">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const isVerified = certData.verificationStatus === 'VERIFIED';
  const qrUrl = window.location.href;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Marketplace
      </Link>

      {/* Main Certificate Card */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden relative">
        
        {/* Certificate Top Banner */}
        <div className={`p-6 text-white ${isVerified ? 'bg-gradient-to-r from-emerald-950 via-stone-900 to-emerald-900' : 'bg-gradient-to-r from-amber-950 to-stone-900'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className={`w-6 h-6 ${isVerified ? 'text-emerald-400' : 'text-amber-400'}`} />
              <span className="font-extrabold text-sm uppercase tracking-wider">
                GramSetu Authenticity Seal
              </span>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide ${isVerified ? 'bg-emerald-500 text-stone-950' : 'bg-amber-500 text-stone-950'}`}>
              {certData.verificationStatus}
            </span>
          </div>

          <div className="mt-4">
            <h1 className="text-2xl font-black tracking-tight">{certData.product?.title}</h1>
            <p className="text-xs text-stone-300 mt-0.5">
              Batch QR Identifier: <span className="font-mono font-bold text-amber-300">{certData.qrId}</span>
            </p>
          </div>
        </div>

        {/* Certificate Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            
            {/* Live QR Code Box */}
            <div className="sm:col-span-1 bg-stone-50 p-4 rounded-2xl border border-stone-200 flex flex-col items-center justify-center space-y-2 text-center">
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <QRCodeSVG value={qrUrl} size={130} />
              </div>
              <span className="text-[10px] text-stone-500 font-semibold">Scan to Verify Authenticity</span>
            </div>

            {/* Batch Details */}
            <div className="sm:col-span-2 space-y-3 text-xs">
              
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-400 uppercase text-[10px]">Producer Enterprise</span>
                  <p className="font-extrabold text-stone-900 text-sm">
                    {certData.product?.entrepreneur?.businessName || 'Sahyadri Rural Enterprise'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-400 uppercase text-[10px]">Origin Village & District</span>
                  <p className="font-bold text-stone-800">
                    {certData.product?.originVillage}, {certData.product?.originDistrict} District, Maharashtra
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-400 uppercase text-[10px]">Batch Manufacturing Record</span>
                  <p className="font-semibold text-stone-800">
                    Batch: {certData.batchNo} | Mfd: {certData.manufactureDate}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Audit Verification Note */}
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs space-y-1">
            <h4 className="font-extrabold text-stone-900 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600" /> Platform Verification Audit Note
            </h4>
            <p className="text-stone-600 leading-relaxed">
              {certData.notes || 'This product batch has undergone GramSetu rural authenticity verification, confirming origin village, producer identity, and compliance with quality guidelines.'}
            </p>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <Link
              to={`/products/${certData.product?.id}`}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Order Verified Product
            </Link>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('QR Verification Certificate link copied to clipboard!');
              }}
              className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" /> Share Certificate
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
