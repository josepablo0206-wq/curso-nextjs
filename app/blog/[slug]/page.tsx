import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { fetchPosts, fetchPostById, fetchRelatedPosts } from '@/lib/api';


// Generate static params for all blog posts
export async function generateStaticParams() {
  const posts = await fetchPosts();
  return posts.map((post) => ({
    slug: post.id.toString(),
  }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  // Handle async params in Next.js 15
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  const post = await fetchPostById(slug);
  
  if (!post) {
    notFound();
  }
  
  const relatedPosts = await fetchRelatedPosts(post.id);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation Header - Reused from homepage */}
      <Header currentPage="blog" />

      <main className="relative z-10 pt-16">
        {/* Hero Section - Featured Image */}
        <section className="relative h-96 lg:h-[500px]">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          </div>
          
          {/* Featured Image */}
          <div className="absolute inset-0">
            <img 
              src={`/blog-post-${post.id}.jpg`}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
          </div>
          
          {/* Floating elements for visual interest */}
          <div className="absolute top-20 right-10 w-16 h-16 bg-green-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 left-10 w-24 h-24 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        </section>

        {/* Blog Post Content */}
        <section className="py-16 lg:py-24 bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Article Header */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-green-400 text-sm font-medium bg-green-500/20 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-gray-400 text-sm">{post.readTime} de lectura</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold uppercase text-white mb-6 leading-tight tracking-wide">
                {post.title}
              </h1>
              
              <div className="flex items-center justify-between border-b border-gray-800 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full flex items-center justify-center border border-green-500/20">
                    <span className="text-green-400 font-bold text-sm">TN</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{post.author}</p>
                    <p className="text-gray-400 text-sm">{post.date}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Article Content */}
            <article className="prose prose-invert prose-lg max-w-none">
              <div 
                className="text-gray-300 leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>
          </div>
        </section>

        {/* Related Posts Grid */}
        <section className="py-16 lg:py-24 bg-gray-900/50 backdrop-blur-sm border-y border-green-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                  Artículos Relacionados
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Explora más contenido técnico</p>
            </div>

            {/* Two Column Grid on Desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <div key={relatedPost.id} className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="flex gap-6">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-green-500/20">
                        <span className="text-green-400 text-lg font-bold">0{index + 1}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-green-400 text-xs font-medium bg-green-500/20 px-2 py-1 rounded">
                          {relatedPost.category}
                        </span>
                        <span className="text-gray-500 text-xs">{relatedPost.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                        {relatedPost.summary}
                      </p>

                      <Link 
                        href={`/blog/${relatedPost.id}`}
                        className="inline-flex items-center text-green-400 hover:text-green-300 font-medium transition-colors text-sm"
                      >
                        Leer artículo 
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
