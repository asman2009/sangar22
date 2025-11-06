import React from 'react';
import { WandSparklesIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-700">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <WandSparklesIcon className="w-8 h-8 text-cyan-400 ml-3" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          دەستکاریکەری وێنەی زیرەک
        </h1>
      </div>
    </header>
  );
};