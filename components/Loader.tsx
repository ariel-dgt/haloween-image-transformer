
import React, { useState, useEffect } from 'react';

const LOADING_MESSAGES = [
  'Brewing a spooky potion...',
  'Summoning the spirits...',
  'Waking the undead...',
  'Carving the pumpkins...',
  'Consulting the crystal ball...',
  'Polishing the vampire fangs...',
  'Unraveling the mummy...',
];

const Loader: React.FC = () => {
  const [message, setMessage] = useState(LOADING_MESSAGES[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = LOADING_MESSAGES.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
        return LOADING_MESSAGES[nextIndex];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 border-8 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-6 text-xl text-gray-200 font-semibold">{message}</p>
      <p className="mt-2 text-gray-400">Please wait, magic is happening!</p>
    </div>
  );
};

export default Loader;
