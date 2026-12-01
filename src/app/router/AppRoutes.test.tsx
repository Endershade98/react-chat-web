// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, test } from 'vitest'
import { AppRoutes } from './AppRoutes'

afterEach(cleanup)

test('opens a conversation and returns to the list', () => {
  render(
    <MemoryRouter>
      <AppRoutes />
    </MemoryRouter>,
  )

  fireEvent.click(screen.getByRole('link', { name: /Anna Rossi/ }))
  expect(screen.getByRole('heading', { name: 'Anna Rossi' })).toBeTruthy()
  expect(
    screen
      .getByRole('link', { name: /Anna Rossi/ })
      .getAttribute('aria-current'),
  ).toBe('page')

  fireEvent.click(screen.getByRole('link', { name: 'Tutte le conversazioni' }))
  expect(
    screen.getByRole('heading', { name: 'Seleziona una conversazione' }),
  ).toBeTruthy()
})

test('handles a direct link to a missing conversation', () => {
  render(
    <MemoryRouter initialEntries={['/conversations/missing']}>
      <AppRoutes />
    </MemoryRouter>,
  )

  expect(
    screen.getByRole('heading', { name: 'Conversazione non trovata' }),
  ).toBeTruthy()
})
