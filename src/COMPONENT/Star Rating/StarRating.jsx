import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const StarRating = () => {
  const [rating, setRating] = useState(0);        // selected rating
  const [hover, setHover] = useState(null);       // star on hover

  return (
    <div className="flex space-x-2">
      {[...Array(5)].map((star, index) => {
        const currentRating = index + 1;
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={currentRating}
              onClick={() => setRating(currentRating)}
              className="hidden"
            />
            <FaStar
              size={30}
              color={
                currentRating <= (hover || rating) ? "gold" : "lightgray"
              }
              onMouseEnter={() => setHover(currentRating)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: "pointer" }}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRating;
