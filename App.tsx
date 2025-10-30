import React, { useState, useCallback } from 'react';
import type { Character, Filter } from './types';
import { HALLOWEEN_CHARACTERS, HALLOWEEN_FILTERS } from './constants';
import Header from './components/Header';
import CameraCapture from './components/CameraCapture';
import CharacterSelector from './components/CharacterSelector';
import FilterSelector from './components/FilterSelector';
import Loader from './components/Loader';
import ImageResult from './components/ImageResult';
import { transformImage } from './services/geminiService';

type AppStep = 'capture' | 'select' | 'processing' | 'filter' | 'result' | 'error';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('capture');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [originalImageMimeType, setOriginalImageMimeType] = useState<string | null>(null);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [filteredImage, setFilteredImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageCapture = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      const mimeType = dataUrl.substring(5, dataUrl.indexOf(';'));
      setOriginalImage(dataUrl);
      setOriginalImageMimeType(mimeType);
      setStep('select');
    };
    reader.readAsDataURL(file);
  };

  const handleCharacterSelect = useCallback(async (character: Character) => {
    if (!originalImage || !originalImageMimeType) {
      setError('Something went wrong with the original image. Please try again.');
      setStep('error');
      return;
    }
    
    setStep('processing');
    setError(null);

    try {
      const base64Data = originalImage.substring(originalImage.indexOf(',') + 1);
      const prompt = `Transform the main subject (person or object) in this image into ${character.promptDetail}. The style should be fun, spooky, and perfect for Halloween. Maintain the original background as much as possible, but enhance it to fit the Halloween theme if appropriate.`;
      const resultImageBase64 = await transformImage(base64Data, originalImageMimeType, prompt);
      setTransformedImage(`data:image/jpeg;base64,${resultImageBase64}`);
      setStep('filter');
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to transform image. ${errorMessage}. Please try again.`);
      setStep('error');
    }
  }, [originalImage, originalImageMimeType]);

  const handleFilterSelect = useCallback(async (filter: Filter) => {
    if (!transformedImage) {
        setError('The transformed image is missing. Please start over.');
        setStep('error');
        return;
    }
    setStep('processing');
    setError(null);
    try {
        const mimeType = transformedImage.substring(5, transformedImage.indexOf(';'));
        const base64Data = transformedImage.substring(transformedImage.indexOf(',') + 1);
        const prompt = `Apply a spooky Halloween filter to this image. The desired effect is: "${filter.promptDetail}". Keep the main subject recognizable, but alter the overall style, lighting, and environment of the image to match the filter description.`;
        const resultImageBase64 = await transformImage(base64Data, mimeType, prompt);
        setFilteredImage(`data:image/jpeg;base64,${resultImageBase64}`);
        setStep('result');
    } catch(e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        setError(`Failed to apply filter. ${errorMessage}. Please try again.`);
        setStep('error');
    }
  }, [transformedImage]);

  const handleReset = () => {
    setStep('capture');
    setOriginalImage(null);
    setOriginalImageMimeType(null);
    setTransformedImage(null);
    setFilteredImage(null);
    setError(null);
  };

  const handleBackToSelect = () => {
    setTransformedImage(null);
    setFilteredImage(null);
    setStep('select');
  };

  const handleChangeCharacter = () => {
    setTransformedImage(null);
    setFilteredImage(null);
    setStep('select');
  };

  const renderStep = () => {
    switch (step) {
      case 'capture':
        return <CameraCapture onImageCapture={handleImageCapture} />;
      case 'select':
        return (
          <div className="w-full flex flex-col items-center">
            <img src={originalImage!} alt="Preview" className="max-w-full h-auto max-h-[40vh] rounded-xl shadow-lg mb-6 border-4 border-orange-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-gray-100 mb-4 text-center">Choose a Halloween Character</h2>
            <CharacterSelector characters={HALLOWEEN_CHARACTERS} onSelect={handleCharacterSelect} />
             <button
                onClick={handleReset}
                className="mt-6 text-sm text-gray-400 hover:text-orange-400 transition-colors"
              >
                Or, take another picture
              </button>
          </div>
        );
       case 'filter':
        return (
            <div className="w-full flex flex-col items-center">
                <img src={transformedImage!} alt="Transformed Preview" className="max-w-full h-auto max-h-[40vh] rounded-xl shadow-lg mb-6 border-4 border-purple-500" />
                <h2 className="text-xl sm:text-2xl font-bold text-gray-100 mb-4 text-center">Now, Apply a Spooky Filter</h2>
                <FilterSelector filters={HALLOWEEN_FILTERS} onSelect={handleFilterSelect} />
                <button
                    onClick={handleBackToSelect}
                    className="mt-6 text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                    Or, choose a different character
                </button>
            </div>
        );
      case 'processing':
        return <Loader />;
      case 'result':
        return <ImageResult originalImage={transformedImage!} transformedImage={filteredImage!} onReset={handleReset} onCharacterChange={handleChangeCharacter} />;
      case 'error':
        return (
            <div className="text-center bg-red-900/50 p-6 rounded-lg border border-red-700">
              <h2 className="text-2xl font-bold text-red-400 mb-4">An Error Occurred</h2>
              <p className="text-red-200 mb-6">{error}</p>
              <button
                onClick={handleReset}
                className="bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-transform transform hover:scale-105"
              >
                Try Again
              </button>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 selection:bg-orange-500/30">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/40 to-gray-900 z-0"
          style={{
              backgroundImage: `radial-gradient(circle at top left, rgba(236, 72, 153, 0.1), transparent 40%),
                              radial-gradient(circle at bottom right, rgba(139, 92, 246, 0.1), transparent 40%)`
          }}
        />
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center flex-grow z-10">
        <Header />
        <main className="w-full flex flex-col items-center justify-center flex-grow p-4">
          {renderStep()}
        </main>
      </div>
    </div>
  );
};

export default App;