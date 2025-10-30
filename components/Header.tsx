
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-6">
      <h1 className="text-4xl sm:text-6xl font-creepster text-orange-500 tracking-wider">
        Halloween Transformer
      </h1>
      <p className="text-gray-400 mt-2">Create your spooky alter-ego!</p>
    </header>
  );
};

export default Header;
