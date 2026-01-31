import React, { useState } from 'react';

// Level 4: Deepest child component
const DisplayUser = ({ user, theme }) => {
  return (
    <div style={{
      padding: '10px',
      border: '1px solid purple',
      margin: '5px',
      backgroundColor: theme === 'dark' ? '#333' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000'
    }}>
      <h4>Level 4: DisplayUser</h4>
      <p>User Name: <strong>{user.name}</strong></p>
      <p>User Role: <strong>{user.role}</strong></p>
      <p>Theme: {theme}</p>
    </div>
  );
};

// Level 3: Middle child
const UserCard = ({ user, theme }) => {
  return (
    <div style={{
      padding: '15px',
      border: '2px solid orange',
      margin: '5px',
      backgroundColor: theme === 'dark' ? '#444' : '#f9f9f9'
    }}>
      <h3>Level 3: UserCard</h3>
      <DisplayUser user={user} theme={theme} />
    </div>
  );
};

// Level 2: Intermediate component
const UserProfile = ({ user, theme }) => {
  return (
    <div style={{
      padding: '15px',
      border: '2px solid blue',
      margin: '5px',
      backgroundColor: theme === 'dark' ? '#555' : '#e8f4f8'
    }}>
      <h3>Level 2: UserProfile</h3>
      <p>Props are being drilled through me to Level 4</p>
      <UserCard user={user} theme={theme} />
    </div>
  );
};

// Level 1: Root component
const PropsDrillingExample = () => {
  const [user] = useState({ name: 'John Doe', role: 'Admin' });
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div style={{
      padding: '20px',
      border: '3px solid red',
      backgroundColor: theme === 'dark' ? '#222' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000'
    }}>
      <h2>2. Props Drilling Example (4+ Levels)</h2>
      <p>Notice how user and theme props are passed down through multiple levels</p>
      <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
      
      <UserProfile user={user} theme={theme} />
    </div>
  );
};

export default PropsDrillingExample;
