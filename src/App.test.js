import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { places, skillGroups, usedIn } from './data';

test('shows the graduation photo and the ways to get in touch', () => {
  render(<App />);
  expect(screen.getByAltText(/graduation cap and gown/i)).toHaveAttribute('src', '/ahmed-1320.webp');
  expect(screen.getAllByRole('link', { name: 'Download CV' })[0]).toHaveAttribute('href', '/Ahmed_Khaled_CV.pdf?v=2026-12');
  expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
});

test('experience comes before projects', () => {
  const { container } = render(<App />);
  const order = [...container.querySelectorAll('section, footer')].map((el) => el.id);
  expect(order).toEqual(['home', 'experience', 'projects', 'skills', 'contact']);
});

test('every selectable skill is backed by a job or project that exists on the page', () => {
  const { container } = render(<App />);
  const unproven = skillGroups.flatMap((g) => g.items).filter((s) => usedIn(s).length === 0);
  expect(unproven).toEqual([]);
  const broken = places.filter((p) => !container.querySelector(p.href));
  expect(broken).toEqual([]);
});

test('picking a skill lights up only where it was used', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'RabbitMQ' }));
  const lit = [...container.querySelectorAll('.place.is-lit a')].map((el) => el.firstChild.textContent);
  expect(lit).toEqual(['Cashier']);
});

test('the slideshow starts on the first project and has every project in it', () => {
  const { container } = render(<App />);
  expect(container.querySelectorAll('.slide')).toHaveLength(7);
  expect(screen.getByRole('button', { name: 'Previous project' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Next project' })).toBeEnabled();
});
