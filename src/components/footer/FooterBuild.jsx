import React from 'react';

export default function FooterBuild() {
  return (
    <footer className="w-full max-w-7xl mx-auto px-6 md:px-10 py-8 border-t border-gray-100 flex justify-between items-center text-sm text-gray-400">
      <p>© {new Date().getFullYear()} Lucas Venero. Crafted with precision.</p>
    </footer>
  );
}