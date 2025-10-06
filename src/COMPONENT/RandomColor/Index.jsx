import React, { useState } from 'react';

const Index = () => {
  const [color, setColor] = useState("#ffffff"); // default background white

  // Random HEX color generator
  const getRandomHexColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  // Random RGB color generator
  const getRandomRgbColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div
      className="h-screen flex flex-col items-center justify-center"
      style={{ backgroundColor: color }} // ✅ dynamic background
    >
      <h2 className="text-xl mb-6 font-bold">
        Current Color: {color}
      </h2>

      <div className="flex flex-row justify-around gap-4">
        <button
          onClick={() => setColor(getRandomHexColor())}
          className="bg-gray-300 p-3 rounded shadow"
        >
          Create Hex Color
        </button>

        <button
          onClick={() => setColor(getRandomRgbColor())}
          className="bg-gray-300 p-3 rounded shadow"
        >
          Create RGB Color
        </button>

     
      </div>
    </div>
  );
};

export default Index;
