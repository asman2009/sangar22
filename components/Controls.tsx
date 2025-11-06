import React, { useState } from 'react';
import { EditAction } from '../types';
import { EraserIcon, MaximizeIcon, SparklesIcon, SendIcon } from './icons';

interface ControlsProps {
  onGenerate: (prompt: string, action: EditAction | 'prompt') => void;
  isLoading: boolean;
  activeAction: EditAction | 'prompt' | null;
}

const actionPrompts = {
  [EditAction.RemoveBackground]: 'Remove the background of this image. The new background should be transparent. Output as a PNG.',
  [EditAction.Upscale]: 'Upscale this image to a higher resolution, enhancing details and sharpness without adding artifacts.',
  [EditAction.EnhanceQuality]: 'Enhance the quality of this image. Improve sharpness, color vibrancy, and clarity. Fix any noise or blur.',
};

const ActionButton: React.FC<{
  action: EditAction;
  label: string;
  icon: React.ReactNode;
  onClick: (prompt: string, action: EditAction) => void;
  isLoading: boolean;
  isActive: boolean;
}> = ({ action, label, icon, onClick, isLoading, isActive }) => (
  <button
    onClick={() => onClick(actionPrompts[action], action)}
    disabled={isLoading}
    className={`flex items-center justify-center w-full px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-200
      ${isLoading ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-cyan-500/20 hover:text-cyan-300 text-gray-300'}
      ${isActive ? 'ring-2 ring-cyan-500 bg-cyan-500/20 text-cyan-300' : ''}`}
  >
    {icon}
    <span className="flex-grow text-center">{label}</span>
  </button>
);


export const Controls: React.FC<ControlsProps> = ({ onGenerate, isLoading, activeAction }) => {
  const [prompt, setPrompt] = useState('');

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, 'prompt');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-300">کردارە خێراکان</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <ActionButton
            action={EditAction.RemoveBackground}
            label="سڕینەوەی باکگراوند"
            icon={<EraserIcon className="w-5 h-5" />}
            onClick={onGenerate}
            isLoading={isLoading}
            isActive={activeAction === EditAction.RemoveBackground}
          />
          <ActionButton
            action={EditAction.Upscale}
            label="گەورەکردن"
            icon={<MaximizeIcon className="w-5 h-5" />}
            onClick={onGenerate}
            isLoading={isLoading}
            isActive={activeAction === EditAction.Upscale}
          />
           <ActionButton
            action={EditAction.EnhanceQuality}
            label="باشترکردن"
            icon={<SparklesIcon className="w-5 h-5" />}
            onClick={onGenerate}
            isLoading={isLoading}
            isActive={activeAction === EditAction.EnhanceQuality}
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-300">دەستکاریکردن بە نووسین</h3>
        <form onSubmit={handlePromptSubmit}>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="بۆ نموونە، 'فلتەرێکی کۆن زیاد بکە' یان 'ئاسمانەکە بکە بە مۆر'"
              disabled={isLoading}
              rows={3}
              className="w-full bg-gray-900 border-2 border-gray-700 rounded-lg p-3 pl-12 focus:ring-cyan-500 focus:border-cyan-500 transition text-sm resize-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className={`absolute left-2 bottom-2 p-2 rounded-full transition-colors duration-200
                ${isLoading || !prompt.trim() ? 'text-gray-600 cursor-not-allowed' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}
              aria-label="دروستکردن بە نووسین"
            >
              {activeAction === 'prompt' && isLoading ? (
                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
              ) : (
                <SendIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};