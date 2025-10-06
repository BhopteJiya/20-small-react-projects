{/*
import React, { useRef } from "react";

const UseRef = () => {
  const inputRef = useRef(null); // Step 1: Ek reference create kiya

  const handleClick = () => {
    inputRef.current.focus(); // Step 3: Input field ko focus kar diya
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Enter text..." />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
};

export default UseRef;
*/}
import React, { useState, useEffect, useRef } from "react";

const UseRef = () => {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(null); // Step 1: Ek reference create kiya

  useEffect(() => {
    prevCountRef.current = count; // Step 3: Har render ke baad update karega
  });

  return (
    <div>
      <h2>Current Count: {count}</h2>
      <h3>Previous Count: {prevCountRef.current}</h3>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>
    </div>
  );
};

export default UseRef;