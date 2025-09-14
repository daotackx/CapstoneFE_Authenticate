
import React from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';

const Index = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '32px 0', textAlign: 'center' }}>
        <h2>Trang chủ</h2>
        <p>Chào mừng bạn đến với Capstone Project!</p>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
