import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { fetchPosts } from '@/lib/api';

export default async function Blog() {
  const posts = await fetchPosts();
  const featuredPost = posts[0];
  const gridPosts = posts.slice(1, 7);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation Header */}
      <Header currentPage="blog" />

      <main className="relative z-10 pt-16">
        {/* Hero Featured Post */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-5xl lg:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                  Blog Técnico
                </span>
              </h1>
              <p className="text-gray-400 text-lg">Artículos sobre desarrollo web y tecnología</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Large image */}
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <img 
                    src="/featured-blog-post.jpg" 
                    alt="Featured post" 
                    className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl border border-green-500/30"
                  />
                  {/* Neon glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-green-500/20 via-transparent to-blue-500/20 blur-xl"></div>
                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
                </div>
              </div>

              {/* Right side - Content */}
              <div className="order-1 lg:order-2 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm font-medium">DESTACADO</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  {featuredPost.title}
                </h2>
                <div className="space-y-3 text-gray-300 text-lg">
                  {featuredPost.summary.split('. ').map((sentence, index) => (
                    <p key={index}>{sentence}.</p>
                  ))}
                </div>
                <Link 
                  href={`/blog/${featuredPost.id}`}
                  className="inline-flex items-center px-8 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50"
                >
                  Leer más 
                  <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                  Todos los Artículos
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Explora más contenido técnico</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {gridPosts.map((post, index) => (
                <div key={post.id} className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:transform hover:scale-105">
                  {/* Thumbnail */}
                  <div className="relative mb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-green-500/20">
                      <span className="text-green-400 text-2xl font-bold">0{index + 2}</span>
                    </div>
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-green-500/10 via-transparent to-blue-500/10 blur-lg"></div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {post.summary}
                  </p>

                  {/* Read button */}
                  <Link 
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-green-400 hover:text-green-300 font-medium transition-colors"
                  >
                    Leer 
                    <span className="ml-2">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
