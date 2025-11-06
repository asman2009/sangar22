import React from 'react';
import type { OriginalImage } from '../types';
import { DownloadIcon, ImageIcon, AlertTriangleIcon } from './icons';
import { Spinner } from './Spinner';


interface ImageViewerProps {
  originalImage: OriginalImage | null;
  editedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const ImagePanel: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-4 flex flex-col items-center justify-center w-full aspect-square relative shadow-lg">
    <h3 className="absolute top-4 right-4 text-lg font-semibold text-gray-300 bg-gray-900/50 px-3 py-1 rounded-full">{title}</h3>
    {children}
  </div>
);

const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex flex-col items-center justify-center text-gray-500 h-full">
    <ImageIcon className="w-16 h-16 mb-4" />
    <span className="text-center">{text}</span>
  </div>
);

export const ImageViewer: React.FC<ImageViewerProps> = ({ originalImage, editedImage, isLoading, error }) => {
  const handleDownload = () => {
    if (editedImage) {
      const link = document.createElement('a');
      link.href = `data:image/png;base64,${editedImage}`;
      link.download = `edited-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <ImagePanel title="سەرەکی">
        {originalImage ? (
          <img
            src={`data:${originalImage.mimeType};base64,${originalImage.data}`}
            alt="Original"
            className="object-contain w-full h-full max-h-full rounded-lg"
          />
        ) : (
          <Placeholder text="وێنەیەک باربکە بۆ دەستپێکردن" />
        )}
      </ImagePanel>

      <ImagePanel title="دەستکاریکراو">
        {isLoading && <Spinner />}
        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center text-red-400 text-center p-4">
             <AlertTriangleIcon className="w-16 h-16 mb-4" />
             <p className="font-semibold">دروستکردن سەرکەوتوو نەبوو</p>
             <p className="text-sm text-gray-400 mt-1">{error}</p>
          </div>
        )}
        {!isLoading && !error && editedImage && (
          <>
            <img
              src={`data:image/png;base64,${editedImage}`}
              alt="Edited"
              className="object-contain w-full h-full max-h-full rounded-lg"
            />
            <button
              onClick={handleDownload}
              className="absolute bottom-4 left-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold p-3 rounded-full shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
              aria-label="داگرتنی وێنە دەستکاریکراوەکە"
            >
              <DownloadIcon className="w-6 h-6" />
            </button>
          </>
        )}
        {!isLoading && !error && !editedImage && (
          <Placeholder text="وێنە دەستکاریکراوەکەت لێرە دەردەکەوێت" />
        )}
      </ImagePanel>
    </div>
  );
};