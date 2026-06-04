import React, { useState, useEffect } from 'react';
import { GlassBox, Button } from '@gourmet/ui';
import { ApiClient } from '@gourmet/utils';
import { Tag, Plus, Trash2, Percent, AlertCircle } from 'lucide-react';

export const Coupons: React.FC = () => {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const client = new ApiClient('http://localhost:5001/api');

  const fetchCoupons = async () => {
    try {
      const res: any = await client.get('/coupons');
      if (res.success) {
        setCoupons(res.data);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch coupons.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !discountPercent) {
      setError('Please fill in all fields.');
      return;
    }

    const discountVal = parseInt(discountPercent, 10);
    if (isNaN(discountVal) || discountVal <= 0 || discountVal > 100) {
      setError('Discount must be between 1% and 100%.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res: any = await client.post('/coupons', {
        code: code.trim().toUpperCase(),
        discountPercent: discountVal
      });

      if (res.success) {
        setCoupons((prev) => [res.data, ...prev]);
        setCode('');
        setDiscountPercent('');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to create coupon.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCoupon = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this coupon?')) {
      return;
    }

    try {
      const res: any = await client.delete(`/coupons/${id}`);
      if (res.success) {
        setCoupons((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to delete coupon.');
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <h1 className="font-display text-3xl font-semibold text-on-surface">Active Coupons</h1>
        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Promotional discount campaign</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Coupon Column */}
        <div className="lg:col-span-1">
          <GlassBox intensity="high" className="p-6 border border-white/5 flex flex-col gap-5">
            <h2 className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
              <Plus size={18} className="text-primary" />
              Launch Coupon
            </h2>

            {error && (
              <div className="flex items-center gap-2 p-3.5 bg-error/10 border border-error/20 rounded-lg text-error text-xs font-semibold">
                <AlertCircle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleCreateCoupon} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Promo Code</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. GOURMET30"
                  className="bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm font-semibold text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Discount Percent</label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(e.target.value)}
                    placeholder="30"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-4 pr-10 text-sm font-semibold text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    <Percent size={14} />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full font-sans font-bold text-xs py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 shadow-[0_4px_10px_rgba(255,107,53,0.15)] mt-2"
              >
                {submitting ? 'Creating...' : 'Create Promo Code'}
              </Button>
            </form>
          </GlassBox>
        </div>

        {/* Coupons List Column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {loading ? (
            <p className="text-on-surface-variant font-display text-lg italic text-center py-20">Loading coupons...</p>
          ) : coupons.length === 0 ? (
            <GlassBox intensity="medium" className="p-16 text-center border border-white/5">
              <p className="font-display text-lg italic text-on-surface-variant">No active coupons available.</p>
            </GlassBox>
          ) : (
            coupons.map((c) => (
              <GlassBox key={c._id} intensity="medium" className="p-5 border border-white/5 flex justify-between items-center transition-all hover:border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Tag size={16} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-sans text-base font-bold text-on-surface tracking-wider">{c.code}</h3>
                    <span className="text-xs text-on-surface-variant">{c.discountPercent}% Discount campaign</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-bold py-1 px-3 rounded-full uppercase tracking-wider ${
                    c.isActive 
                      ? 'bg-tertiary/10 text-tertiary-dim border border-tertiary/20' 
                      : 'bg-surface-high text-on-surface-variant'
                  }`}>
                    {c.isActive ? 'Active' : 'Expired'}
                  </span>
                  
                  <button
                    onClick={() => handleDeleteCoupon(c._id)}
                    className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error/10 cursor-pointer transition-colors"
                    title="Delete Coupon"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </GlassBox>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Coupons;
