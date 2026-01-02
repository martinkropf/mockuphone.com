import React from 'react';
import { useDraggable } from '@dnd-kit/core';

interface TextLayerProps {
  id: string;
  text: string;
  font: string;
  size: number;
  color: string;
  weight: string;
  alignment: string;
  lineHeight: number;
  position: { x: number; y: number };
}

const TextLayer = ({ id, text, font, size, color, weight, alignment, lineHeight, position }: TextLayerProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style = {
    position: 'absolute' as 'absolute',
    left: `${position.x}px`,
    top: `${position.y}px`,
    fontFamily: font,
    fontSize: `${size}px`,
    color: color,
    fontWeight: weight,
    textAlign: alignment as 'left' | 'center' | 'right',
    lineHeight: lineHeight,
    cursor: 'move',
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {text}
    </div>
  );
};

export default TextLayer;
