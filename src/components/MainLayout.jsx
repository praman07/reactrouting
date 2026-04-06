import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import { Toaster } from 'sonner';

const MainLayout = ({ children }) => (
  <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#fff', display: 'flex', flexDirection: 'column' }}>
    <Toaster position="bottom-right" richColors theme="dark" />
    <Navbar />
    <CartDrawer />
    <main style={{ maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '32px 32px 64px', flex: 1 }}>
      {children}
    </main>
    <Footer />
  </div>
);

export default MainLayout;
