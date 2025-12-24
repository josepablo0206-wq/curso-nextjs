import React from 'react'
import { render, screen } from '@testing-library/react'
import Header from '@/components/Header'

describe('Header Component', () => {
  it('renders navigation links correctly', () => {
    render(<Header />)
    
    expect(screen.getByText('TU.NOMBRE')).toBeInTheDocument()
    expect(screen.getByText('Inicio')).toBeInTheDocument()
    expect(screen.getByText('Sobre Mí')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
    expect(screen.getByText('Proyectos')).toBeInTheDocument()
  })

  it('highlights current page correctly', () => {
    render(<Header currentPage="home" />)
    
    const homeLink = screen.getByText('Inicio')
    expect(homeLink).toHaveClass('text-green-400')
    
    const aboutLink = screen.getByText('Sobre Mí')
    expect(aboutLink).toHaveClass('text-gray-300')
  })

  it('applies correct styling for about page', () => {
    render(<Header currentPage="about" />)
    
    const aboutLink = screen.getByText('Sobre Mí')
    expect(aboutLink).toHaveClass('text-green-400')
    
    const homeLink = screen.getByText('Inicio')
    expect(homeLink).toHaveClass('text-gray-300')
  })

  it('has correct link destinations', () => {
    render(<Header />)
    
    expect(screen.getByText('TU.NOMBRE').closest('a')).toHaveAttribute('href', '/')
    expect(screen.getByText('Inicio').closest('a')).toHaveAttribute('href', '/')
    expect(screen.getByText('Sobre Mí').closest('a')).toHaveAttribute('href', '/about')
    expect(screen.getByText('Blog').closest('a')).toHaveAttribute('href', '/blog')
    expect(screen.getByText('Proyectos').closest('a')).toHaveAttribute('href', '/projects')
  })
})
