import { render, screen, fireEvent } from '@testing-library/react'
import App from './App.jsx'

describe('Greeting App', () => {
  it('shows label, input, and button', () => {
    render(<App />)

    expect(screen.getByText(/Enter Your Name/i)).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText(/Type your name here/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Greet/i })).toBeInTheDocument()
  })

  it('displays greeting after clicking greet', () => {
    render(<App />)

    const input = screen.getByPlaceholderText(/Type your name here/i)
    const button = screen.getByRole('button', { name: /Greet/i })

    fireEvent.change(input, { target: { value: 'Alex' } })
    fireEvent.click(button)

    expect(screen.getByText(/Hello Alex/i)).toBeInTheDocument()
  })

  it('triggers at most one animation layer at a time', () => {
    render(<App />)

    const button = screen.getByRole('button', { name: /Greet/i })

    fireEvent.click(button)
    const layers = document.querySelectorAll('.animation-layer')
    expect(layers.length).toBeLessThanOrEqual(1)
  })
})

