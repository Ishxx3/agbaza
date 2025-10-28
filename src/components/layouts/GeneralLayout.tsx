import React from 'react';
import Navbar from '../organisms/common/navbar/index';
import Footer from '../organisms/common/footer/index';

const GeneralLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className='w-full min-h-screen overflow-x-hidden'>
      <Navbar />
      <main className='w-full'>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default GeneralLayout;