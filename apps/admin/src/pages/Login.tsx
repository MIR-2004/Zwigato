import React, { useState } from 'react';
import { GlassBox, Button } from '@gourmet/ui';
import { ApiClient } from '@gourmet/utils';
import { Shield, Lock, Mail, AlertCircle, Sparkles } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (token: string, user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const client = new ApiClient('http://localhost:5001/api');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please provide all credentials.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res: any = await client.post('/auth/login', {
        email: email.trim(),
        password: password
      });

      if (res.success && res.data) {
        if (res.data.role !== 'admin') {
          setError('Access denied. This portal is exclusive to administrators.');
          return;
        }

        // Persist token
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('adminUser', JSON.stringify(res.data));
        
        onLoginSuccess(res.data.token, res.data);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative ambient glowing backdrops */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-tertiary/10 blur-[120px] pointer-events-none" />

      <GlassBox intensity="high" className="w-full max-w-md p-8 border border-white/10 flex flex-col gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative z-10">
        
        {/* Portal Branding */}
        <div className="flex flex-col gap-2 text-center">
          <div className="mx-auto w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary mb-2 shadow-[0_8px_20px_rgba(255,107,53,0.1)]">
            <Shield size={22} />
          </div>
          <span className="font-display text-2xl font-bold tracking-wider text-on-surface">
            GOURMET <span className="text-primary font-light">MOTION</span>
          </span>
          <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">
            Administrative Access Portal
          </span>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-error/10 border border-error/20 rounded-xl text-error text-xs font-semibold">
            <AlertCircle size={15} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs font-semibold">
          
          <div className="flex flex-col gap-1.5">
            <label className="uppercase tracking-widest text-[9px] font-bold text-on-surface-variant">Admin Email</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gourmet.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm font-semibold text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                <Mail size={16} />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="uppercase tracking-widest text-[9px] font-bold text-on-surface-variant">Security Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm font-semibold text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                <Lock size={16} />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full font-sans font-bold text-xs py-3.5 px-5 rounded-xl cursor-pointer transition-all duration-300 shadow-[0_8px_20px_rgba(255,107,53,0.15)] mt-3 flex items-center justify-center gap-2"
          >
            <Sparkles size={14} />
            <span>{submitting ? 'Verifying Gateway...' : 'Authenticate Access'}</span>
          </Button>

        </form>

      </GlassBox>
    </div>
  );
};

export default Login;
