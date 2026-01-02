import React from 'react';

const DeviceFrame = ({ children }) => {
  const frameStyle = {
    position: 'relative',
    width: '375px', // Example width for an iPhone
    height: '812px', // Example height for an iPhone
    border: '16px solid black',
    borderRadius: '36px',
    boxShadow: '0px 0px 40px rgba(0, 0, 0, 0.5)',
    overflow: 'hidden',
  };

  const reflectionStyle = {
    content: '',
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 100%)',
    opacity: 0.5,
  };

  return (
    <div style={frameStyle}>
      <div style={reflectionStyle}></div>
      {children}
    </div>
  );
};

export default DeviceFrame;
