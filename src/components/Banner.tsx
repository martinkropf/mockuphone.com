import React from 'react';

const Banner = ({ children }) => {
  const bannerStyle = {
    width: '1200px', // Example width for a Twitter banner
    height: '675px', // Example height for a Twitter banner
    backgroundColor: '#f0f0f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return <div style={bannerStyle}>{children}</div>;
};

export default Banner;
