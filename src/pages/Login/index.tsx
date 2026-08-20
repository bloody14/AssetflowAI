import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };
  
  return (
    <div className="min-h-screen bg-offwhite flex flex-col justify-center items-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-sm bg-white border border-border rounded-lg shadow-md p-8"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-graphite-900 p-2 rounded-md mb-4">
            <Package className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-semibold text-text-primary">Sign in to AssetFlow</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:border-graphite-700"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:border-graphite-700"
              required
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-graphite-900 text-white py-2.5 rounded-md font-medium hover:bg-graphite-800 transition-colors mt-6"
          >
            Sign In
          </button>
        </form>
      </motion.div>
      
      <div className="mt-8 text-center">
        <p className="text-sm text-text-muted">AssetFlow AI • Asset Intelligence Platform</p>
      </div>
    </div>
  );
};
