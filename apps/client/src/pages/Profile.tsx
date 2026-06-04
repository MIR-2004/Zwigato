import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { Button, GlassBox } from '@gourmet/ui';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.addresses?.[0] || '');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setSubmitting(true);
    try {
      await updateProfile({ name, phone, address });
      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 md:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-on-surface mb-8 border-b border-white/5 pb-4">
        Haute Credentials
      </h1>

      <GlassBox intensity="medium" className="p-8 border border-white/5 shadow-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {success && (
            <div className="bg-tertiary/15 border border-tertiary/25 text-tertiary-dim p-3 rounded-lg text-xs font-semibold text-center">
              Credentials updated successfully.
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Full Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-surface-low border border-white/10 rounded-lg py-3 px-4 text-sm text-on-surface outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email Address (Locked)</label>
            <input 
              type="email" 
              disabled
              value={user?.email || ''}
              className="bg-surface-low/50 border border-white/5 rounded-lg py-3 px-4 text-sm text-on-surface-variant/50 outline-none cursor-not-allowed"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Phone Number</label>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-surface-low border border-white/10 rounded-lg py-3 px-4 text-sm text-on-surface outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Primary Dispatch Address</label>
            <textarea 
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-surface-low border border-white/10 rounded-lg py-3 px-4 text-sm text-on-surface outline-none focus:border-primary transition-colors resize-none"
            />
          </div>

          <Button type="submit" disabled={submitting} variant="primary" className="w-full mt-2 py-3.5">
            {submitting ? 'Updating...' : 'Commit Credentials'}
          </Button>
        </form>
      </GlassBox>
    </div>
  );
};

export default Profile;
