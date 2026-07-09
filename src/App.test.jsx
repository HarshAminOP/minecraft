// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('Minecraft manual experience', () => {
  it('shows grounded survival and automation knowledge', () => {
    render(<App />)

    expect(screen.getByText(/Minecraft Survival & Technical Manual/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Redstone Dust/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Hopper/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Comparator/i).length).toBeGreaterThan(0)
  })
})
