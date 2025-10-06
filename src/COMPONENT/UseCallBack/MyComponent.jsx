{/*

const MyComponent = ({ count }) => {
    const handleClick = () => {
        console.log("Button clicked!");
        };
        
        return <button onClick={handleClick}>Click Me</button>;
        };
        export default MyComponent
        import { useState, useCallback } from "react";
        
const MyComponent = () => {
  const [count, setCount] = useState(0);

  // useCallback will return the same function reference unless count changes
  const handleClick = useCallback(() => {
    console.log("Button clicked! Count:", count);
  }, [count]); // dependency list

  return (
    <div className="flex flex-col m-3 justify-center" >
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button  className="p-2 bg-amber-300 "   onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default MyComponent;
*/}
import { useState, useCallback } from "react";

const MyComponent = () => {
  const [count, setCount] = useState(0);

  // useCallback will return the same function reference unless count changes
  const handleClick = () => {
    console.log("Button clicked! Count:", count);
  } // dependency list

  return (
    <div className="flex flex-col m-3 justify-center" >
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button  className="p-2 bg-amber-300 "   onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default MyComponent;