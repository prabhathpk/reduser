import React from 'react';

const StateManagementAnalysis = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '900px', fontFamily: 'Arial' }}>
      <h2>4. Global vs Local State Management Analysis</h2>
      
      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>🔴 Modal Visibility</h3>
        <p><strong>Recommendation: LOCAL STATE</strong></p>
        <div style={{ backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '3px', marginTop: '10px' }}>
          <p><strong>Reasoning:</strong></p>
          <ul>
            <li>Modal state is usually specific to a single component or parent</li>
            <li>Different modals (login, confirmation, edit) have independent visibility states</li>
            <li>Other parts of the app don't need to know about specific modal states</li>
            <li>Reduces unnecessary re-renders across the app</li>
            <li>Example: useState or local component state is sufficient</li>
          </ul>
          <p><strong>Example:</strong> const [isModalOpen, setIsModalOpen] = useState(false);</p>
        </div>
      </div>

      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>🟢 Logged-in User</h3>
        <p><strong>Recommendation: GLOBAL STATE (Redux/Context)</strong></p>
        <div style={{ backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '3px', marginTop: '10px' }}>
          <p><strong>Reasoning:</strong></p>
          <ul>
            <li>User information is needed across multiple components (navbar, sidebar, profile, settings)</li>
            <li>Authentication state affects the entire application flow</li>
            <li>Many components need to access user data (permissions, profile, preferences)</li>
            <li>Requires persistence (local storage, session)</li>
            <li>Prevents prop drilling through many components</li>
          </ul>
          <p><strong>Best Tools:</strong> Redux, Zustand, or Context API + useReducer</p>
          <p><strong>Example:</strong> Redux slice for auth with user profile, token, permissions</p>
        </div>
      </div>

      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>🔵 Theme Switcher</h3>
        <p><strong>Recommendation: GLOBAL STATE (Context or Redux)</strong></p>
        <div style={{ backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '3px', marginTop: '10px' }}>
          <p><strong>Reasoning:</strong></p>
          <ul>
            <li>Theme affects every visual component in the application</li>
            <li>Needs to be accessible from anywhere (sidebar, navbar, settings, etc.)</li>
            <li>Should persist to user preferences (localStorage)</li>
            <li>Prevents massive prop drilling to all styled components</li>
            <li>Often used with CSS-in-JS or theme providers</li>
          </ul>
          <p><strong>Best Tools:</strong> Context API (lightweight) or Redux</p>
          <p><strong>Example:</strong></p>
          <pre style={{ backgroundColor: '#eee', padding: '10px', borderRadius: '3px', overflow: 'auto' }}>
{`const ThemeContext = createContext();
&lt;ThemeProvider theme={'{theme}'}&gt;
  &lt;App /&gt;
&lt;/ThemeProvider&gt;`}
          </pre>
        </div>
      </div>

      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>🟡 Search Input Field</h3>
        <p><strong>Recommendation: LOCAL STATE (unless searching across app)</strong></p>
        <div style={{ backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '3px', marginTop: '10px' }}>
          <p><strong>Reasoning:</strong></p>
          <ul>
            <li>Usually specific to a search component or page</li>
            <li>User input changes frequently - local state is performant</li>
            <li>Results might be global, but the input itself is usually local</li>
            <li>EXCEPTION: If you need search history, filters, or cross-page search persistence</li>
            <li>Avoids unnecessary app-wide re-renders as user types</li>
          </ul>
          <p><strong>When to use GLOBAL:</strong></p>
          <ul>
            <li>Search results need to be shared across multiple pages</li>
            <li>You need to maintain search history</li>
            <li>Search state needs to persist (e.g., page refresh)</li>
          </ul>
          <p><strong>Example (Local):</strong> const [searchTerm, setSearchTerm] = useState('');</p>
          <p><strong>Example (Global for persistence):</strong> Redux for search history and filters</p>
        </div>
      </div>

      <div style={{ padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px', marginTop: '20px' }}>
        <h3>📋 Summary Table</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#ddd' }}>
              <th style={{ border: '1px solid #999', padding: '8px', textAlign: 'left' }}>State Type</th>
              <th style={{ border: '1px solid #999', padding: '8px', textAlign: 'left' }}>Scope</th>
              <th style={{ border: '1px solid #999', padding: '8px', textAlign: 'left' }}>Tool</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Modal Visibility</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Local</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>useState</td>
            </tr>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Logged-in User</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Global</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Redux / Zustand</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Theme Switcher</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Global</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Context API</td>
            </tr>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Search Input</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>Local (usually)</td>
              <td style={{ border: '1px solid #999', padding: '8px' }}>useState</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StateManagementAnalysis;
