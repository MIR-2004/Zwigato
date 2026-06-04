import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Button } from '@gourmet/ui';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-center text-on-surface">Sign In</h2>
      
      {error && (
        <div className="bg-red-500/15 border border-red-500/25 text-red-400 p-3 rounded-lg text-xs font-semibold text-center">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email Address</label>
        <input 
          type="email" 
          required 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="bg-surface-low border border-white/10 rounded-lg py-3 px-4 text-sm text-on-surface outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant/40"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Password</label>
        <input 
          type="password" 
          required 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="bg-surface-low border border-white/10 rounded-lg py-3 px-4 text-sm text-on-surface outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant/40"
        />
      </div>

      <Button type="submit" disabled={submitting} variant="primary" className="w-full mt-2 py-3.5">
        {submitting ? 'Authenticating...' : 'Explore Cellars'}
      </Button>

      <div className="text-center text-xs text-on-surface-variant mt-2 font-semibold">
        Don't have a culinary membership?{' '}
        <Link to="/register" className="text-primary hover:text-primary-dim transition-colors">
          Register Here
        </Link>
      </div>
    </form>
  );
};

export default Login;
