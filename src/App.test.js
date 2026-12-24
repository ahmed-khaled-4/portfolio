import React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';
import { skillGroups, usedIn } from './data';

test('shows the graduation photo and the ways to get in touch', () => {
  render(<App />);
  expect(screen.getByAltText(/graduation cap and gown/i)).toHaveAttribute('src', '/ahmed-graduation.jpg');
  expect(screen.getAllByRole('link', { name: 'Download CV' })[0]).toHaveAttribute('href', '/Ahmed_Khaled_CV.pdf');
  expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
});

test('every selectable skill is backed by a job or project', () => {
  const unproven = skillGroups.flatMap((g) => g.items).filter((s) => usedIn(s).length === 0);
  expect(unproven).toEqual([]);
});

test('picking a skill shows where it was used', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'RabbitMQ' }));
  const receipt = within(container.querySelector('.receipt'));
  expect(receipt.getByText('Multi-tenant POS platform')).toBeInTheDocument();
  expect(receipt.queryByText('Waed Company')).not.toBeInTheDocument();
});

test('a traced sale lands only in its own store', () => {
  jest.useFakeTimers();
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Store B' }));
  for (let i = 0; i < 4; i += 1) act(() => jest.advanceTimersByTime(1600));
  const lit = [...container.querySelectorAll('.trace-tenants .is-lit')].map((n) => n.textContent);
  expect(lit).toEqual(['Store B data']);
  jest.useRealTimers();
});
