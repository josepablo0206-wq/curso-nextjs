import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { mockProjects, mockTalks } from '@/lib/data';


export default function About() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation Header - Reused from homepage */}
      <Header currentPage="about" />

      <main className="relative z-10 pt-16">
        {/* About Me Section */}
        <section className="py-20 bg-gray-900/50 backdrop-blur-sm border-y border-green-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Profile Image */}
              <div className="order-2 lg:order-1">
                <img 
                  src="/profile-placeholder.jpg" 
                  alt="Profile picture of Tu Nombre" 
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl border border-green-500/30"
                />
              </div>

              {/* Right side - Content */}
              <div className="order-1 lg:order-2 space-y-6">
                <h2 className="text-4xl font-bold">
                  <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                    About me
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
                    y comparto conocimiento a través de contenido técnico y charlas.
                  </p>
                  <p>
                    Mi objetivo es siempre crear soluciones que no solo funcionen bien, sino que también 
                    ofrezcan experiencias excepcionales a los usuarios.
                  </p>
                </div>
                <Link 
                  href="/contact"
                  className="inline-block px-8 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50"
                >
                  Contactar
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Algunos de mis trabajos destacados</p>
            </div>

            {/* 4-column grid on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockProjects.map((project) => (
                <div key={project.id} className="bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:transform hover:scale-105">
                  {/* Project Image */}
                  <div className="relative h-48">
                    <img 
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, index) => (
                        <span 
                          key={index}
                          className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Talks Section */}
        <section className="py-20 bg-gray-900/50 backdrop-blur-sm border-y border-green-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                  Talks
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Charlas y presentaciones</p>
            </div>

            {/* 2 horizontal cards on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mockTalks.map((talk) => (
                <div key={talk.id} className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all duration-300">
                  <div className="flex gap-6">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-green-500/20">
                        <img 
                          src={talk.thumbnailUrl}
                          alt={talk.title}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-green-400 text-xs font-medium bg-green-500/20 px-2 py-1 rounded">
                          {talk.event}
                        </span>
                        <span className="text-gray-500 text-xs">{talk.date}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                        {talk.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {talk.summary}
                      </p>

                      <Link 
                        href={`/talks/${talk.id}`}
                        className="inline-flex items-center text-green-400 hover:text-green-300 font-medium transition-colors text-sm"
                      >
                        Ver charla 
                        <span className="ml-2">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Reused from homepage */}
      <Footer />
    </div>
  );
}
