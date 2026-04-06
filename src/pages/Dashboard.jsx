import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Logo from '../components/ui/Logo';
import { LogOut, User } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white p-8">
      <nav className="max-w-6xl mx-auto flex justify-between items-center mb-16">
        <Logo />
        <Button variant="secondary" className="w-auto py-2" onClick={handleLogout}>
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </nav>

      <main className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="w-24 h-24 bg-volt rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl shadow-volt/20">
          <User className="text-black w-12 h-12" />
        </div>
        
        <h1 className="text-5xl font-black">
          Welcome back, <span className="text-volt">{user?.fullName || 'User'}!</span>
        </h1>
        
        <p className="text-muted text-xl max-w-lg mx-auto">
          You have successfully logged into the SkyMart marketplace. Start exploring our latest products and exclusive deals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 text-left">
          <div className="p-8 rounded-3xl bg-card-bg/50 border border-muted/20 backdrop-blur-sm group hover:border-volt/50 transition-colors">
            <h3 className="text-2xl font-bold mb-3">Browse Products</h3>
            <p className="text-muted mb-6">Discover thousands of unique items curated just for you.</p>
            <Button variant="primary">Shop Now</Button>
          </div>
          <div className="p-8 rounded-3xl bg-card-bg/50 border border-muted/20 backdrop-blur-sm group hover:border-volt/50 transition-colors">
            <h3 className="text-2xl font-bold mb-3">Your Account</h3>
            <p className="text-muted mb-6">Manage your orders, returns, and personal profile.</p>
            <Button variant="secondary">View Profile</Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
