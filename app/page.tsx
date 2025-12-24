import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { fetchPosts } from '@/lib/api';

export default async function Home() {
  const posts = await fetchPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 4);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent"></div>
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
                    Tu Nombre
                  </span>
                </h1>
                <div className="relative">
                  <p className="text-2xl lg:text-3xl text-green-400 font-medium">
                    Desarrollador en formación
                  </p>
                  {/* Neon underline effect */}
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-transparent blur-sm"></div>
                </div>
              </div>
              
              <div className="space-y-4 text-gray-300 text-lg">
                <p>
                  Creando experiencias digitales innovadoras con tecnologías de vanguardia. 
                  Especializado en desarrollo web moderno y soluciones creativas.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50">
                  Ver Proyectos
                </button>
                <button className="px-8 py-3 border-2 border-green-500 text-green-400 font-bold rounded-lg hover:bg-green-500 hover:text-black transition-all duration-300">
                  Contactar
                </button>
              </div>
            </div>
            
            {/* Right side - Abstract modern image */}
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="/placeholder-abstract-cyberpunk.jpg" 
                  alt="Abstract Cyberpunk Art" 
                  className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl"
                />
                {/* Neon glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-green-500/20 via-transparent to-blue-500/20 blur-xl"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center text-green-400">
            <span className="text-sm mb-2">Scroll</span>
            <div className="w-6 h-10 border-2 border-green-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Header (appears after hero on scroll) */}
      <Header currentPage="home" />

      <main className="relative z-10">
        {/* About Me Section */}
        <section className="py-20 bg-gray-900/50 backdrop-blur-sm border-y border-green-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src="/placeholder-profile.jpg" 
                  alt="Profile" 
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl border border-green-500/30"
                />
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <h2 className="text-4xl font-bold">
                  <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                    Sobre Mí
                  </span>
                </h2>
                <div className="space-y-4 text-gray-300 text-lg">
                  <p>
                    Desarrollador apasionado con especialización en tecnologías web modernas. 
                    Me enfoco en crear experiencias digitales que combinan diseño innovador y funcionalidad robusta.
                  </p>
                  <p>
                    Con experiencia en frontend y backend, domino las mejores prácticas del desarrollo 
                    para construir aplicaciones escalables y mantenibles.
                  </p>
                  <p>
                    Fuera del código, exploro nuevas tecnologías, contribuyo a proyectos open source 
                    y comparto conocimiento a través de contenido técnico.
                  </p>
                </div>
                <Link 
                  href="/about"
                  className="inline-block px-8 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50"
                >
                  Conocer más
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                  Blog Técnico
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Artículos sobre desarrollo web y tecnología</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Featured Article */}
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm font-medium">DESTACADO</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{featuredPost.title}</h3>
                <p className="text-gray-300 mb-6">{featuredPost.summary}</p>
                <Link 
                  href={`/blog/${featuredPost.id}`}
                  className="inline-flex items-center text-green-400 hover:text-green-300 font-medium transition-colors"
                >
                  Leer más 
                  <span className="ml-2">→</span>
                </Link>
              </div>

              {/* Recent Posts List */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-green-400 mb-6">Artículos Recientes</h3>
                {recentPosts.map((post, index) => (
                  <div key={post.id} className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-green-500/30 transition-all duration-300">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-green-500/20">
                          <span className="text-green-400 text-xs font-bold">0{index + 1}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-2">{post.title}</h4>
                        <p className="text-gray-400 text-sm mb-3">{post.summary}</p>
                        <Link 
                          href={`/blog/${post.id}`}
                          className="inline-flex items-center text-green-400 hover:text-green-300 text-sm font-medium transition-colors"
                        >
                          Leer 
                          <span className="ml-1">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
