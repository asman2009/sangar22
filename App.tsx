import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ImageViewer } from './components/ImageViewer';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { editImageWithGemini } from './services/geminiService';
import type { OriginalImage } from './types';
import { EditAction } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<OriginalImage | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<EditAction | 'prompt' | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage({
        data: (reader.result as string).split(',')[1],
        mimeType: file.type,
      });
      setEditedImage(null);
      setError(null);
    };
    reader.onerror = () => {
      setError("خوێندنەوەی فایلی وێنەکە سەرکەوتوو نەبوو.");
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = useCallback(async (prompt: string, action: EditAction | 'prompt') => {
    if (!originalImage) {
      setError("تکایە سەرەتا وێنەیەک باربکە.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);
    setActiveAction(action);

    try {
      const result = await editImageWithGemini(originalImage.data, originalImage.mimeType, prompt);
      setEditedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "هەڵەیەکی نەزانراو ڕوویدا.");
    } finally {
      setIsLoading(false);
      setActiveAction(null);
    }
  }, [originalImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="sticky top-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-6 text-cyan-400">کۆنترۆڵەکان</h2>
              <div className="space-y-6">
                <ImageUploader onImageUpload={handleImageUpload} disabled={isLoading} />
                {originalImage && (
                  <Controls
                    onGenerate={handleGenerate}
                    isLoading={isLoading}
                    activeAction={activeAction}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ImageViewer
              originalImage={originalImage}
              editedImage={editedImage}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;