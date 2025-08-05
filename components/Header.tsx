import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-base-300 shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" 
            alt="HERE AND NOW AI Logo"
            className="h-10"
          />
        </div>
        <div>
          {/* Placeholder for user profile or other actions */}
        </div>
      </div>
    </header>
  );
};

export default Header;