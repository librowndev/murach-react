import "./Counter.css";
import { useState } from "react";

const Counter = ({text}) => {
  const [count, setCount] = useState(0);

  // One statement, long format
  /*const incrementCount = (prevCount) => {
      return prevCount + 1;
  };*/

  // One statement, concise format
  //const incrementCount = (prevCount) => prevCount + 1;

  //const handleClick = () => setCount(incrementCount);

  return (
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        {text} {count}
      </button>
  );
};

export default Counter;