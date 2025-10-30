
import React, { useRef } from 'react';
import CameraIcon from './icons/CameraIcon';

interface CameraCaptureProps {
  onImageCapture: (file: File) => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onImageCapture }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageCapture(event.target.files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="w-full flex flex-col items-center justify-center text-center p-8">
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={handleClick}
        className="group flex flex-col items-center justify-center p-8 sm:p-12 border-4 border-dashed border-orange-500/50 rounded-2xl hover:border-orange-500 hover:bg-orange-500/10 transition-all duration-300 transform hover:scale-105"
      >
        <CameraIcon className="w-16 h-16 sm:w-24 sm:h-24 text-orange-500/80 group-hover:text-orange-500 transition-colors" />
        <span className="mt-6 text-xl sm:text-2xl font-bold text-gray-200">Take a Picture</span>
        <span className="mt-2 text-gray-400">to begin the transformation...</span>
      </button>
    </div>
  );
};

export default CameraCapture;
