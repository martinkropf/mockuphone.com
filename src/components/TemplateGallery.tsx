import React, { useState, useEffect } from 'react';
import { aiService } from '../services/ai';

const TemplateGallery = () => {
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    // In a real application, you would fetch this from a server or a file.
    const mockTemplates = [
      { id: 1, name: 'Simple App Store', thumbnailUrl: 'https://via.placeholder.com/150' },
      { id: 2, name: 'Feature Showcase', thumbnailUrl: 'https://via.placeholder.com/150' },
      { id: 3, name: 'Social Media Post', thumbnailUrl: 'https://via.placeholder.com/150' },
    ];
    setTemplates(mockTemplates);
  }, []);

  const handleGenerateTemplate = async () => {
    const newTemplate = await aiService.generateTemplateVariation({});
    setTemplates([...templates, newTemplate]);
  };

  return (
    <div>
      <h2>Template Gallery</h2>
      <button onClick={handleGenerateTemplate}>Generate AI Template</button>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {templates.map((template) => (
          <div key={template.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
            <img src={template.thumbnailUrl} alt={template.name} style={{ width: '100%' }} />
            <h3>{template.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateGallery;
