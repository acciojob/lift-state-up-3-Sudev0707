// App.js
import React, { useState } from "react";
import './../styles/App.css';

const ChildComponentOne = ({ onSelectOption }) => {
  return (
    <div className="child-one">
      <h4>Child component 1 </h4>
      <button onClick={() => onSelectOption("Option 1")}>
        Select Option 1
      </button>
    </div>
  );
};

const ChildComponentTwo = ({ onSelectOption }) => {
  return (
    <div className="child-two">
      <h4>Child component 2 </h4>
      <button onClick={() => onSelectOption("Option 2")}>
        Select Option 2
      </button>
    </div>
  );
};

const App = () => {
  const [selectedOption, setSelectedOption] = useState("");

  const updateSelectedOption = (option) => {
    setSelectedOption(option);
  };

  return (
    <div className="parent">
      <h2>Parent Component</h2>     
      <ChildComponentOne onSelectOption={updateSelectedOption} />
      <ChildComponentTwo onSelectOption={updateSelectedOption} />
       <p>Selected Option: {selectedOption || "None"}</p>
    </div>
  );
};

export default App;