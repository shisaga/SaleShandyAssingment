import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';

const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'signup' ? 'signup' : 'login';
  
  const [isLogin, setIsLogin] = useState(initialTab === 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login, signup } = useAuthStore();
  const { addToast } = useUIStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const success = await login(email, password);
        if (success) {
          addToast('success', 'Logged in successfully');
          navigate('/');
        } else {
          addToast('error', 'Invalid email or password');
        }
      } else {
        const success = await signup(name, email, password);
        if (success) {
          addToast('success', 'Account created successfully');
          navigate('/');
        } else {
          addToast('error', 'Email already exists');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-400px)] grid place-items-center py-sp-12 px-sp-4">
      <div className="w-full max-w-[440px]">
        <div className="bg-surface border border-border rounded-r-xl p-sp-10 shadow-lg animate-fade-in">
          <div className="text-center mb-sp-8">
            <h1 className="text-fs-2xl font-display font-bold mb-sp-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p className="text-text-2 text-fs-sm">
              {isLogin 
                ? 'Enter your details to access your account.' 
                : 'Sign up to start shopping with ShopVerse.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-sp-5">
            {!isLogin && (
              <div className="flex flex-col gap-sp-2">
                <label className="text-fs-sm font-medium text-text-2" htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  className="input"
                  placeholder="John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required={!isLogin}
                />
              </div>
            )}

            <div className="flex flex-col gap-sp-2">
              <label className="text-fs-sm font-medium text-text-2" htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-sp-2">
              <div className="flex justify-between items-center">
                <label className="text-fs-sm font-medium text-text-2" htmlFor="password">Password</label>
                {isLogin && <a href="#" className="text-fs-xs text-accent-2 hover:underline">Forgot password?</a>}
              </div>
              <input
                id="password"
                type="password"
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-full h-12 mt-sp-2 text-fs-base"
              disabled={loading}
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-sp-6 text-center text-fs-sm text-text-2">
            {isLogin ? (
              <p>
                Don't have an account?{' '}
                <button className="text-accent-2 font-bold hover:underline" onClick={() => setIsLogin(false)}>
                  Sign up
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button className="text-accent-2 font-bold hover:underline" onClick={() => setIsLogin(true)}>
                  Sign in
                </button>
              </p>
            )}
          </div>
          <div className="mt-sp-8 p-sp-4 bg-bg-2 rounded-r-md border border-dashed border-border-2 text-fs-xs text-text-3 text-center leading-relaxed">
            <strong>Demo Account:</strong><br />
            Email: alex@example.com<br />
            Password: password123
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
