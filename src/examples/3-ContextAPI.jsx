import React, { useState, createContext, useContext } from 'react';

// Create contexts
const UserContext = createContext();
const ThemeContext = createContext();

// Custom hooks to use contexts
const useUser = () => useContext(UserContext);
const useTheme = () => useContext(ThemeContext);

// Level 4: Deepest child component (no props needed!)
const DisplayUser = () => {
  const user = useUser();
  const theme = useTheme();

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

// Level 3: Middle child (no need to receive or pass props)
const UserCard = () => {
  const theme = useTheme();

  return (
    <div style={{
      padding: '15px',
      border: '2px solid orange',
      margin: '5px',
      backgroundColor: theme === 'dark' ? '#444' : '#f9f9f9'
    }}>
      <h3>Level 3: UserCard</h3>
      <p style={{ fontSize: '12px', fontStyle: 'italic' }}>
        No props drilling needed! I access context directly.
      </p>
      <DisplayUser />
    </div>
  );
};

// Level 2: Intermediate component (no props needed!)
const UserProfile = () => {
  return (
    <div style={{
      padding: '15px',
      border: '2px solid blue',
      margin: '5px'
    }}>
      <h3>Level 2: UserProfile</h3>
      <p style={{ fontSize: '12px', fontStyle: 'italic' }}>
        No props drilling through me anymore!
      </p>
      <UserCard />
    </div>
  );
};

// Level 1: Root component with providers
const ContextAPIExample = () => {
  const [user] = useState({ name: 'Jane Smith', role: 'Developer' });
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={theme}>
        <div style={{
          padding: '20px',
          border: '3px solid red',
          backgroundColor: theme === 'dark' ? '#222' : '#fff',
          color: theme === 'dark' ? '#fff' : '#000'
        }}>
          <h2>3. Context API Solution</h2>
          <p>Compare this to Props Drilling - no need to pass props through intermediate components!</p>
          <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
          
          <UserProfile />
        </div>
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
};

export default ContextAPIExample;
