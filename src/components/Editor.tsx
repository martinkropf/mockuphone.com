import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { DndContext } from '@dnd-kit/core';
import TextLayer from './TextLayer';
import DeviceFrame from './DeviceFrame';
import Banner from './Banner';
import AIRemixSidebar from './AIRemixSidebar';
import BrandKit from './BrandKit';
import { aiService } from '../services/ai';
import useHistory from '../hooks/useHistory';

const Editor = () => {
  const [textLayers, setTextLayers, undo, redo] = useHistory([]);
  const [selectedLayer, setSelectedLayer] = useState(null);
  const [pixelRatio, setPixelRatio] = useState(1);
  const [theme, setTheme] = useState('light');
  const [bannerMode, setBannerMode] = useState(false);
  const canvasRef = useRef(null);

  const addTextLayer = () => {
    const newLayer = {
      id: `text-${Date.now()}`,
      text: 'Hello, World!',
      font: 'Arial',
      size: 24,
      color: theme === 'light' ? '#000000' : '#ffffff',
      weight: 'normal',
      alignment: 'left',
      lineHeight: 1.2,
      position: { x: 50, y: 50 },
    };
    setTextLayers([...textLayers, newLayer]);
    setSelectedLayer(newLayer.id);
  };

  const handleTextChange = (e) => {
    const newTextLayers = textLayers.map((layer) => {
      if (layer.id === selectedLayer) {
        return { ...layer, text: e.target.value };
      }
      return layer;
    });
    setTextLayers(newTextLayers, true);
  };

  const handleExport = (isBanner = false) => {
    if (canvasRef.current === null) {
      return;
    }

    toPng(canvasRef.current, { cacheBust: true, pixelRatio })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = isBanner ? 'banner.png' : 'screenshot.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleGenerateHeadline = async () => {
    if (!selectedLayer) {
      alert('Please select a text layer first.');
      return;
    }
    const currentLayer = textLayers.find((l) => l.id === selectedLayer);
    if (currentLayer) {
      const newText = await aiService.generateText(currentLayer.text);
      const newTextLayers = textLayers.map((layer) => {
        if (layer.id === selectedLayer) {
          return { ...layer, text: newText };
        }
        return layer;
      });
      setTextLayers(newTextLayers);
    }
  };

  const handleSuggestLayout = async () => {
    const layout = await aiService.suggestLayout('dummy-screenshot');
    setTextLayers(layout.textLayers);
  };

  const handleDragEnd = (event) => {
    const { active, delta } = event;
    const newTextLayers = textLayers.map((layer) => {
      if (layer.id === active.id) {
        return {
          ...layer,
          position: {
            x: layer.position.x + delta.x,
            y: layer.position.y + delta.y,
          },
        };
      }
      return layer;
    });
    setTextLayers(newTextLayers);
  };

  const handleRemix = async (style) => {
    if (!selectedLayer) {
      alert('Please select a text layer first.');
      return;
    }
    const newStyle = await aiService.remixLayout(style);
    const newTextLayers = textLayers.map((layer) => {
      if (layer.id === selectedLayer) {
        return { ...layer, ...newStyle };
      }
      return layer;
    });
    setTextLayers(newTextLayers);
  };

  const handleApplyBrand = (brand) => {
    if (!selectedLayer) {
      alert('Please select a text layer first.');
      return;
    }
    const newTextLayers = textLayers.map((layer) => {
      if (layer.id === selectedLayer) {
        return { ...layer, ...brand };
      }
      return layer;
    });
    setTextLayers(newTextLayers);
  };

  const canvasStyle = {
    flex: 1,
    border: '1px solid #ccc',
    padding: '1rem',
    position: 'relative',
    backgroundColor: theme === 'light' ? '#ffffff' : '#000000',
  };

  const CanvasContent = () => (
    <>
      <h2>Canvas</h2>
      {textLayers.map((layer) => (
        <div key={layer.id} onClick={() => setSelectedLayer(layer.id)}>
          <TextLayer {...layer} />
        </div>
      ))}
    </>
  );

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div style={{ display: 'flex', height: '100vh' }}>
        <div ref={canvasRef} style={canvasStyle}>
          {bannerMode ? (
            <Banner>
              <CanvasContent />
            </Banner>
          ) : (
            <DeviceFrame>
              <CanvasContent />
            </DeviceFrame>
          )}
        </div>
        <div style={{ width: '300px', border: '1px solid #ccc', padding: '1rem' }}>
          {/* Sidebar for editing properties */}
          <h2>Sidebar</h2>
          <button onClick={undo}>Undo</button>
          <button onClick={redo}>Redo</button>
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            Toggle Theme
          </button>
          <button onClick={() => setBannerMode(!bannerMode)}>
            {bannerMode ? 'Device Mode' : 'Banner Mode'}
          </button>
          <button onClick={addTextLayer}>Add Text</button>
          <select onChange={(e) => setPixelRatio(parseInt(e.target.value))}>
            <option value="1">1x</option>
            <option value="2">2x (Retina)</option>
            <option value="4">4x (4K)</option>
          </select>
          <button onClick={() => handleExport(false)}>Export as PNG</button>
          <button onClick={() => handleExport(true)}>Export as Banner</button>
          <button onClick={handleGenerateHeadline}>Generate Headline</button>
          <button onClick={handleSuggestLayout}>Suggest Layout</button>
          {selectedLayer && (
            <div>
              <h3>Edit Text Layer</h3>
              <textarea
                value={textLayers.find((l) => l.id === selectedLayer)?.text}
                onChange={handleTextChange}
              />
            </div>
          )}
          <AIRemixSidebar onRemix={handleRemix} />
          <BrandKit onApplyBrand={handleApplyBrand} />
        </div>
      </div>
    </DndContext>
  );
};

export default Editor;
