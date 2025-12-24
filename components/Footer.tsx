import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-green-500/20">
      <div className="absolute inset-0 bg-gradient-to-t from-green-900/10 to-transparent"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <p className="text-gray-400 text-center md:text-left">
              &copy; 2025 Tu Nombre. Todos los derechos reservados.
            </p>
            <p className="text-green-400/60 text-sm mt-2 text-center md:text-left">
              Desarrollado con Next.js y Tailwind CSS
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-colors font-medium"
            >
              Twitter/X
            </Link>
            <Link 
              href="https://tiktok.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-colors font-medium"
            >
              TikTok
            </Link>
            <Link 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-colors font-medium"
            >
              LinkedIn
            </Link>
            <Link 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-400 transition-colors font-medium"
            >
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
