import React from "react";

const ChildComponent2 = ({setSelectedOption}) => {
  const handleClick = () => {
    setSelectedOption('Option 2');
    }

  return (
    <div className="child2">
      <h2>Child Component 2</h2>
      <button onClick={handleClick}>Option 2</button>
    </div>
  );
};

export default ChildComponent2;
