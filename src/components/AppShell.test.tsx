import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppShell } from './AppShell'
import { ThemeProvider } from '../state/ThemeProvider'

describe('application branding', () => {
  it('shows the NEWTON icon in the shared header and NEWTON in the footer', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<div>Главная страница</div>} />
            </Route>
          </Routes>
        </ThemeProvider>
      </MemoryRouter>,
    )

    const homeLink = screen.getByRole('link', { name: 'Главная' })
    expect(homeLink.querySelector('img')).toHaveAttribute('src', '/newton-512.png')
    expect(homeLink.querySelector('img')).toHaveAttribute('alt', '')
    expect(container.querySelector('footer')).toHaveTextContent('NEWTON')
    expect(screen.queryByText('Сессия')).not.toBeInTheDocument()
  })
})
