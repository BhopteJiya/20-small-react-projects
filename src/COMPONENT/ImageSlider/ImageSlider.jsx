import React, { useEffect, useState } from "react";

const ImageSlider = () => {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);

  // Fetch images from API
  useEffect(() => {
    fetch("/images.json") // replace with your API URL
      .then((res) => res.json())
      .then((data) => setImages(data.images));
  }, []);

  // Auto slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images]);

  if (images.length === 0) return <p>Loading...</p>;

 

  return (
    <div className="flex flex-col items-center">
      <div className="w-[600px] h-[400px] overflow-hidden rounded-2xl shadow-lg">
        <img
          src={images[index].url}
          alt={`slide-${index}`}
          className="w-full h-full object-cover transition-all duration-700"
        />
      </div>
      <div className="flex mt-4 space-x-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              index === i ? "bg-blue-500" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
