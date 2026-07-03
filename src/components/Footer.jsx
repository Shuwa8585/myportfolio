import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-textSecondary text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} Shua Esther. All rights reserved.
        </p>
        <p className="text-textSecondary text-sm flex items-center">
          Made with <span className="text-red-500 mx-1">❤️</span> by Shua Esther
        </p>
      </div>
    </footer>
  );
};

export default Footer;
