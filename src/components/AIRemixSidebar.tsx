import React from 'react';

const AIRemixSidebar = ({ onRemix }) => {
  const suggestions = [
    { id: 1, name: 'Bold & Modern' },
    { id: 2, name: 'Elegant & Minimal' },
    { id: 3, name: 'Playful & Fun' },
  ];

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginTop: '1rem' }}>
      <h3>AI Remix</h3>
      <ul>
        {suggestions.map((suggestion) => (
          <li key={suggestion.id}>
            <button onClick={() => onRemix(suggestion.name)}>{suggestion.name}</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AIRemixSidebar;
