import React from "react";

const ChildComponent1 = (props) => {
  const handleClick = () => {
      props.setSelectedOption('Option 1');
  };

  return (
    <div className="child1">
      <h2>Child Component 1</h2>
      <button onClick={handleClick}>Option 1</button>
    </div>
  );
};

export default ChildComponent1;
