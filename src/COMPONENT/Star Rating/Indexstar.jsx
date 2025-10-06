import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const Indexstar = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="star-rating flex space-x-2 justify-center mt-10">
      {[...Array(5)].map((_, index) => {
        index = index + 1;
        return (
          <FaStar
            key={index}
            color={index <= (hover || rating) ? "gold" : "lightgray"}
            onClick={() => setRating(index)}
            onMouseEnter={() => setHover(index)}   // ✅ use onMouseEnter (better than onMouseMove)
            onMouseLeave={() => setHover(rating)}
            size={60}
            style={{ cursor: "pointer" }}
          />
        );
      })}
    </div>
  );
};

export default Indexstar;
