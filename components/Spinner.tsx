import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-t-transparent border-cyan-400 rounded-full animate-spin"></div>
      <p className="text-lg text-cyan-200 animate-pulse">دروست دەکرێت...</p>
    </div>
  );
};