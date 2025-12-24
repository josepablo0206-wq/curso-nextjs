import Link from 'next/link';

interface HeaderProps {
  currentPage?: 'home' | 'about' | 'blog' | 'projects';
}

export default function Header({ currentPage }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-green-500/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-green-400">
              TU.NOMBRE
            </Link>
          </div>
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'home' 
                    ? 'text-green-400' 
                    : 'text-gray-300 hover:text-green-400'
                }`}
              >
                Inicio
              </Link>
              <Link 
                href="/about" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'about' 
                    ? 'text-green-400' 
                    : 'text-gray-300 hover:text-green-400'
                }`}
              >
                Sobre Mí
              </Link>
              <Link 
                href="/blog" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'blog' 
                    ? 'text-green-400 hover:text-white' 
                    : 'text-gray-300 hover:text-green-400'
                }`}
              >
                Blog
              </Link>
              <Link 
                href="/projects" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'projects' 
                    ? 'text-green-400' 
                    : 'text-gray-300 hover:text-green-400'
                }`}
              >
                Proyectos
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
