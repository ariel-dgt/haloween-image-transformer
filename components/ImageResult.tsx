import React from 'react';
import DownloadIcon from './icons/DownloadIcon';
import RetryIcon from './icons/RetryIcon';
import ChangeCharacterIcon from './icons/ChangeCharacterIcon';

interface ImageResultProps {
  originalImage: string;
  transformedImage: string;
  onReset: () => void;
  onCharacterChange: () => void;
}

const ImageResult: React.FC<ImageResultProps> = ({ originalImage, transformedImage, onReset, onCharacterChange }) => {
  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="text-3xl font-creepster text-orange-500 mb-6 tracking-wide">Your Spooky Masterpiece!</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        <div className="text-center">
          <h3 className="text-lg font-bold text-gray-400 mb-2">Before Filter</h3>
          <img src={originalImage} alt="Original" className="rounded-lg shadow-md w-full border-2 border-gray-700" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold text-green-400 mb-2">After Filter</h3>
          <img src={transformedImage} alt="Transformed" className="rounded-lg shadow-lg w-full border-2 border-orange-500" />
        </div>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-4 w-full sm:w-auto">
        <a
          href={transformedImage}
          download="halloween-transformation.jpg"
          className="flex items-center justify-center w-full sm:w-auto bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105"
        >
          <DownloadIcon className="w-6 h-6 mr-2" />
          Download
        </a>
        <button
          onClick={onCharacterChange}
          className="flex items-center justify-center w-full sm:w-auto bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition-all transform hover:scale-105"
        >
          <ChangeCharacterIcon className="w-6 h-6 mr-2" />
          Change Character
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center w-full sm:w-auto bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-all transform hover:scale-105"
        >
          <RetryIcon className="w-6 h-6 mr-2" />
          Try Another
        </button>
      </div>
    </div>
  );
};

export default ImageResult;