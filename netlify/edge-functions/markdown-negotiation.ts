export default async (request: Request, context: any) => {
  const accept = request.headers.get("accept") ?? "";
  const pathname = new URL(request.url).pathname;

  if (!accept.includes("text/markdown") || pathname !== "/") {
    return context.next();
  }

  const rewritten = await context.rewrite("/index.md");
  return new Response(rewritten.body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "vary": "Accept"
    }
  });
};
