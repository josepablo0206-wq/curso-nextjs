export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  imageUrl: string;
}

export interface Talk {
  id: number;
  title: string;
  summary: string;
  event: string;
  date: string;
  thumbnailUrl: string;
}

export const mockPosts: BlogPost[] = [
  {
    id: 1,
    title: "PLatzi-Getting Started with Next.js 15",
    summary: "Learn how to build modern web applications with the latest Next.js features and App Router.",
    content: `
      <p>Next.js 15 represents a significant leap forward in web development, bringing powerful new features that enhance both developer experience and application performance. The App Router, introduced in previous versions, has been refined to offer even more flexibility and power.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Key Features of Next.js 15</h2>
      <p>One of the most exciting aspects of Next.js 15 is the enhanced Server Components. These components run exclusively on the server, reducing the JavaScript bundle size sent to the client and improving initial load times. This architectural shift allows developers to build more efficient applications without sacrificing functionality.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Improved Performance</h3>
      <p>The latest version introduces significant performance optimizations, including faster builds, improved hot module replacement, and better caching strategies. These improvements translate to faster development cycles and more responsive applications.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Getting Started</h2>
      <p>To begin your journey with Next.js 15, you'll need Node.js 18.17 or later. Once you have the prerequisites installed, creating a new project is as simple as running a single command:</p>
      
      <p>The framework's zero-config approach means you can start building immediately, with sensible defaults that work out of the box. As your application grows, Next.js provides the flexibility to customize every aspect of your build process.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Conclusion</h3>
      <p>Next.js 15 is more than just an incremental update; it's a comprehensive platform that empowers developers to build the next generation of web applications. Whether you're building a personal blog or an enterprise-scale application, Next.js provides the tools and features you need to succeed.</p>
    `,
    author: "Tu Nombre",
    date: "15 de Diciembre, 2025",
    readTime: "5 min",
    category: "Next.js"
  },
  {
    id: 2,
    title: "TypeScript Best Practices",
    summary: "Essential TypeScript patterns and practices for building scalable applications.",
    content: `
      <p>TypeScript has become an indispensable tool in modern web development, providing static typing that catches errors early and improves code maintainability. Understanding TypeScript best practices is crucial for building robust applications.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Type Safety First</h2>
      <p>The primary benefit of TypeScript is its ability to catch type-related errors during development rather than runtime. By leveraging TypeScript's powerful type system, you can create more reliable and self-documenting code.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Interface vs Type Aliases</h3>
      <p>Choosing between interfaces and type aliases is a common decision in TypeScript development. Interfaces are generally preferred for object shapes that might be extended, while type aliases are better for unions, intersections, and primitive types.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Advanced Patterns</h2>
      <p>As your TypeScript skills grow, you'll discover advanced patterns like conditional types, mapped types, and template literal types. These features enable you to create highly flexible and reusable type definitions.</p>
    `,
    author: "Tu Nombre",
    date: "12 de Diciembre, 2025",
    readTime: "7 min",
    category: "TypeScript"
  },
  {
    id: 3,
    title: "Responsive Design with Tailwind CSS",
    summary: "Create beautiful responsive layouts using Tailwind CSS utility classes.",
    content: `
      <p>Tailwind CSS has revolutionized the way we approach styling in web development. Its utility-first approach enables rapid development while maintaining consistency across your application.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Mobile-First Approach</h2>
      <p>Tailwind's responsive utilities follow a mobile-first philosophy, making it easy to create designs that work beautifully across all devices. Starting with mobile styles and progressively enhancing for larger screens ensures a solid foundation.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Custom Configuration</h3>
      <p>While Tailwind provides extensive utilities out of the box, its real power comes from customization. The tailwind.config.js file allows you to extend the default theme with your brand colors, spacing, and more.</p>
    `,
    author: "Tu Nombre",
    date: "10 de Diciembre, 2025",
    readTime: "4 min",
    category: "CSS"
  },
  {
    id: 4,
    title: "Modern React Hooks",
    summary: "Deep dive into custom hooks and advanced React patterns for better code organization.",
    content: `
      <p>React Hooks have fundamentally changed how we write React components. They provide a more direct API to React concepts and enable powerful composition patterns.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Custom Hooks</h2>
      <p>Custom hooks are the key to reusable logic in React applications. By extracting stateful logic into custom hooks, you can share behavior between components without changing their component hierarchy.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Best Practices</h3>
      <p>When creating custom hooks, it's important to follow naming conventions, handle edge cases, and provide clear interfaces. Well-designed custom hooks make your code more testable and maintainable.</p>
    `,
    author: "Tu Nombre",
    date: "8 de Diciembre, 2025",
    readTime: "6 min",
    category: "React"
  },
  {
    id: 5,
    title: "State Management with Zustand",
    summary: "Explore modern state management solutions using Zustand.",
    content: `
      <p>Zustand has emerged as a popular alternative to Redux for state management in React applications. Its minimal API and TypeScript support make it an excellent choice for modern applications.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">Why Zustand?</h2>
      <p>Unlike Redux, Zustand doesn't require providers or complex setup. It's boilerplate-free and provides a simple, intuitive API that's easy to learn and use.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Advanced Features</h3>
      <p>Zustand supports middleware, persistence, and devtools integration out of the box. These features make it suitable for both simple and complex state management needs.</p>
    `,
    author: "Tu Nombre",
    date: "5 de Diciembre, 2025",
    readTime: "5 min",
    category: "State Management"
  },
  {
    id: 6,
    title: "Building APIs with Next.js",
    summary: "Learn how to create RESTful APIs using Next.js API routes.",
    content: `
      <p>Next.js API routes provide a powerful way to build backend functionality alongside your frontend application. This full-stack approach simplifies development and deployment.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">API Routes Fundamentals</h2>
      <p>API routes in Next.js are server-side functions that handle HTTP requests. They support all HTTP methods and can be used to create complete REST APIs or GraphQL endpoints.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Best Practices</h3>
      <p>When building APIs with Next.js, it's important to handle errors properly, validate input, and implement proper authentication. These practices ensure your API is secure and reliable.</p>
    `,
    author: "Tu Nombre",
    date: "3 de Diciembre, 2025",
    readTime: "8 min",
    category: "API"
  },
  {
    id: 7,
    title: "Authentication Strategies",
    summary: "Implement secure authentication in modern web applications.",
    content: `
      <p>Authentication is a critical aspect of web application security. Understanding different authentication strategies helps you choose the right approach for your application.</p>
      
      <h2 class="text-2xl font-bold text-white mb-5 tracking-wide">JWT vs Sessions</h2>
      <p>JSON Web Tokens and sessions are two popular authentication approaches. JWTs are stateless and work well for distributed systems, while sessions provide better control and can be easily revoked.</p>
      
      <h3 class="text-xl font-bold text-white mb-3 tracking-wide">Security Best Practices</h3>
      <p>Implementing secure authentication requires attention to detail. From password hashing to CSRF protection, each layer of security plays a crucial role in protecting user data.</p>
    `,
    author: "Tu Nombre",
    date: "1 de Diciembre, 2025",
    readTime: "10 min",
    category: "Security"
  }
];

export const mockProjects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Modern online shopping experience with React and Node.js",
    tech: ["React", "Node.js", "MongoDB"],
    imageUrl: "/project-1.jpg"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    imageUrl: "/project-2.jpg"
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Real-time weather monitoring with data visualization",
    tech: ["Vue.js", "API Integration", "Charts.js"],
    imageUrl: "/project-3.jpg"
  },
  {
    id: 4,
    title: "Social Media Analytics",
    description: "Analytics platform for social media performance tracking",
    tech: ["Python", "React", "D3.js"],
    imageUrl: "/project-4.jpg"
  }
];

export const mockTalks: Talk[] = [
  {
    id: 1,
    title: "The Future of Web Development",
    summary: "Exploring emerging technologies and trends shaping the future of web development, including AI integration and new frameworks.",
    event: "Tech Conference 2025",
    date: "March 15, 2025",
    thumbnailUrl: "/talk-1.jpg"
  },
  {
    id: 2,
    title: "Building Scalable Applications",
    summary: "Best practices for creating applications that can grow with your user base and handle increased load effectively.",
    event: "Developer Summit",
    date: "February 28, 2025",
    thumbnailUrl: "/talk-2.jpg"
  }
];

// Helper functions
export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return mockPosts.find((post) => post.id.toString() === slug);
};

export const getRelatedPosts = (currentPostId: number, limit: number = 6): BlogPost[] => {
  return mockPosts
    .filter(post => post.id !== currentPostId)
    .slice(0, limit);
};
