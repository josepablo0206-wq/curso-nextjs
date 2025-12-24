import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { notFound } from 'next/navigation'
import BlogPost from '@/app/blog/[slug]/page'
import { fetchPostById, fetchRelatedPosts } from '@/lib/api'

// Mock the API functions
jest.mock('@/lib/api', () => ({
  fetchPostById: jest.fn(),
  fetchRelatedPosts: jest.fn()
}))

// Mock React.use to handle async params
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  use: jest.fn()
}))

// Mock the components
jest.mock('@/components/Header', () => ({
  __esModule: true,
  default: ({ currentPage }: { currentPage: string }) => <div data-testid="header">Header - {currentPage}</div>
}))

jest.mock('@/components/Footer', () => ({
  __esModule: true,
  default: () => <div data-testid="footer">Footer</div>
}))

// Mock the data
const mockPosts = [
  {
    id: 1,
    title: 'Test Post 1',
    summary: 'Test summary 1',
    content: '<p>Test content 1</p>',
    category: 'React',
    readTime: '5 min',
    author: 'Test Author',
    date: '2024-01-01'
  },
  {
    id: 2,
    title: 'Test Post 2',
    summary: 'Test summary 2',
    content: '<p>Test content 2</p>',
    category: 'TypeScript',
    readTime: '3 min',
    author: 'Test Author',
    date: '2024-01-02'
  }
]

// Mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn()
}))

describe('BlogPost Component', () => {
  const mockFetchPostById = fetchPostById as jest.MockedFunction<typeof fetchPostById>
  const mockFetchRelatedPosts = fetchRelatedPosts as jest.MockedFunction<typeof fetchRelatedPosts>
  const mockNotFound = notFound as jest.MockedFunction<typeof notFound>

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders blog post with basic content', async () => {
    const mockPost = mockPosts[0]
    const mockRelatedPosts = [mockPosts[1]]
    
    mockFetchPostById.mockResolvedValue(mockPost)
    mockFetchRelatedPosts.mockResolvedValue(mockRelatedPosts)

    const params = Promise.resolve({ slug: '1' })
    render(<BlogPost params={params} />)

    // Esperar que el componente renderice correctamente
    await waitFor(() => {
      expect(screen.getByText('Test Post 1')).toBeInTheDocument()
    })

    // Verificar elementos básicos
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Test Author')).toBeInTheDocument()
    expect(screen.getByTestId('header')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()
  })

  it('displays related posts section', async () => {
    const mockPost = mockPosts[0]
    const mockRelatedPosts = [mockPosts[1]]
    
    mockFetchPostById.mockResolvedValue(mockPost)
    mockFetchRelatedPosts.mockResolvedValue(mockRelatedPosts)

    const params = Promise.resolve({ slug: '1' })
    render(<BlogPost params={params} />)

    // Esperar que aparezcan los artículos relacionados
    await waitFor(() => {
      expect(screen.getByText('Artículos Relacionados')).toBeInTheDocument()
    })

    expect(screen.getByText('Test Post 2')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
  })

  it('calls notFound when post does not exist', async () => {
    mockFetchPostById.mockResolvedValue(null)

    const params = Promise.resolve({ slug: '999' })
    
    // El componente debería llamar a notFound() cuando el post no existe
    render(<BlogPost params={params} />)

    // Verificamos que notFound fue llamado
    await waitFor(() => {
      expect(mockNotFound).toHaveBeenCalled()
    })
  })

  it('renders navigation links correctly', async () => {
    const mockPost = mockPosts[0]
    const mockRelatedPosts = [mockPosts[1]]
    
    mockFetchPostById.mockResolvedValue(mockPost)
    mockFetchRelatedPosts.mockResolvedValue(mockRelatedPosts)

    const params = Promise.resolve({ slug: '1' })
    render(<BlogPost params={params} />)

    await waitFor(() => {
      const relatedPostLink = screen.getByText('Leer artículo')
      expect(relatedPostLink).toBeInTheDocument()
    })
  })

  it('renders header and footer components', async () => {
    const mockPost = mockPosts[0]
    const mockRelatedPosts = [mockPosts[1]]
    
    mockFetchPostById.mockResolvedValue(mockPost)
    mockFetchRelatedPosts.mockResolvedValue(mockRelatedPosts)

    const params = Promise.resolve({ slug: '1' })
    render(<BlogPost params={params} />)

    await waitFor(() => {
      expect(screen.getByTestId('header')).toBeInTheDocument()
      expect(screen.getByTestId('footer')).toBeInTheDocument()
    })

    expect(screen.getByText('Header - blog')).toBeInTheDocument()
  })
})
