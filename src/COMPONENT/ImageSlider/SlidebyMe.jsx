import React, { useEffect, useState } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const SlidebyMe = ({ url }) => {
  const [images, setImages] = useState([]);
  const [currentslide, setCurrentslide] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errorMess, setErrorMess] = useState(null);

  // Fetch images from JSON
  const fetchImages = async (getUrl) => {
    setLoading(true);
    try {
      const response = await fetch(getUrl);
      const data = await response.json();
      if (data && data.images) {
        setImages(data.images);
      }
      setLoading(false);
    } catch (e) {
      setErrorMess(e.message);
      setLoading(false);
    }
  };

  // Fetch on mount
  useEffect(() => {
    if (url) fetchImages(url);
  }, [url]);

  // Reset slide index if new images load
  useEffect(() => {
    if (images.length > 0) setCurrentslide(0);
  }, [images]);

  if (loading) return <div>Loading...</div>;
  if (errorMess) return <div>Error: {errorMess}</div>;
  if (images.length === 0) return <div>No images found</div>;

  const prevSlide = () => {
    setCurrentslide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentslide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="slider" style={{ position: 'relative', width: '600px', margin: '0 auto' }}>
      <FiArrowLeft
        style={{ position: 'absolute', top: '50%', left: '10px', cursor: 'pointer', fontSize: '24px' }}
        onClick={prevSlide}
      />
      {images[currentslide] && (
        <img
          src={images[currentslide].url}
          alt={`slide-${currentslide}`}
          style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '10px' }}
        />
      )}
      <FiArrowRight
        style={{ position: 'absolute', top: '50%', right: '10px', cursor: 'pointer', fontSize: '24px' }}
        onClick={nextSlide}
      />
    <div className='m-5 flex justify-around flex-row' >
      <button onClick={prevSlide} 
      className='m-5  p-4 rounded shadow-md shadow-amber-400 bg-amber-200 border-1 hover:'
      >prev</button>
      <button onClick={nextSlide}
            className='m-5  p-4 rounded shadow-md shadow-amber-400 bg-amber-200 border-1 hover:'
      >next</button>
    </div>

    </div>
  );
};

export default SlidebyMe;
