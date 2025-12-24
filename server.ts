import { mockPosts } from './lib/data';

const server = Bun.serve({
  port: 3001,
  routes: {
    "/api/posts": {
      GET: () => {
        return Response.json(mockPosts);
      }
    }
  },
  fetch(req: Request) {
    return new Response("Not Found", { status: 404 });
  }
});

console.log(`Server running at ${server.url}`);
console.log(`Posts endpoint available at ${server.url}api/posts`);
