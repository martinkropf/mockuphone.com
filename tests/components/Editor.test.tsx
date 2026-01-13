import React from 'react';
import { render } from '@testing-library/react';
import Editor from '../../src/components/Editor';
import { expect, test } from 'vitest';

test('Editor component snapshot', () => {
  const { asFragment } = render(<Editor />);
  expect(asFragment()).toMatchSnapshot();
});
