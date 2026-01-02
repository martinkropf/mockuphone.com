import { test, expect, vi } from 'vitest';
import { aiService } from '../../src/services/ai';
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import Editor from '../../src/components/Editor';

test('AI service integration', async () => {
  const generateTextSpy = vi.spyOn(aiService, 'generateText');
  const suggestLayoutSpy = vi.spyOn(aiService, 'suggestLayout');

  render(<Editor />);

  // Test generate headline
  fireEvent.click(screen.getByText('Add Text'));
  fireEvent.click(screen.getByText('Generate Headline'));
  expect(generateTextSpy).toHaveBeenCalled();

  // Test suggest layout
  fireEvent.click(screen.getByText('Suggest Layout'));
  expect(suggestLayoutSpy).toHaveBeenCalled();
});
