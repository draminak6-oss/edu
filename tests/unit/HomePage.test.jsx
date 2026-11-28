import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HomePage } from '../src/features/public/HomePage.jsx'

describe('HomePage', () => {
  it('renders the Phase 2 foundation heading', ()>() => {
    render(<HomePage />)
    expect(screen.getByRole('heading', { name: 'EDU Platform' })).toBeInTheDocument()
  })
})
