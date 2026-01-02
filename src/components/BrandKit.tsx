import React from 'react';

const BrandKit = ({ onApplyBrand }) => {
  const brand = {
    colors: ['#ff0000', '#00ff00', '#0000ff'],
    fonts: ['Georgia', 'Verdana', 'Courier New'],
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginTop: '1rem' }}>
      <h3>Brand Kit</h3>
      <div>
        <h4>Colors</h4>
        {brand.colors.map((color) => (
          <button
            key={color}
            style={{ backgroundColor: color, width: '30px', height: '30px', margin: '5px' }}
            onClick={() => onApplyBrand({ color })}
          />
        ))}
      </div>
      <div>
        <h4>Fonts</h4>
        {brand.fonts.map((font) => (
          <button key={font} onClick={() => onApplyBrand({ font })}>
            {font}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BrandKit;
