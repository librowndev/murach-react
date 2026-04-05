import "./Counter.css";
import { useState } from "react";

const Counter = (props) => {
  const [count, setCount] = useState(0);

  const incrementCount = (prevCount) => {
      const newCount = prevCount + 1;
      return newCount;
  };

  const handleClick = () => setCount(incrementCount);

  return (
      <button onClick={handleClick}>
        {props.text} {count}
      </button>
  );
};

export default Counter;