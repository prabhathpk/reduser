import React, { useState } from 'react';

// Child component 1: Display counter
const CounterDisplay = ({ count }) => {
  return <div style={{ padding: '10px', border: '1px solid blue', margin: '5px' }}>
    <h3>Counter Display</h3>
    <p>Current Count: <strong>{count}</strong></p>
  </div>;
};

// Child component 2: Button to increment/decrement
const CounterButtons = ({ count, onIncrement, onDecrement }) => {
  return <div style={{ padding: '10px', border: '1px solid green', margin: '5px' }}>
    <h3>Counter Buttons</h3>
    <button onClick={onIncrement}>Increment (+)</button>
    <button onClick={onDecrement}>Decrement (-)</button>
    <p>Count is now: {count}</p>
  </div>;
};

// Parent component: Lifting state up
const LiftingStateUpExample = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);

  return (
    <div style={{ padding: '20px', border: '2px solid red', backgroundColor: '#f0f0f0' }}>
      <h2>1. Lifting State Up Example</h2>
      <p>Both child components share the same counter state from parent</p>
      
      <CounterDisplay count={count} />
      <CounterButtons 
        count={count} 
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />
    </div>
  );
};

export default LiftingStateUpExample;
