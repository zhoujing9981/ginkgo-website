const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

export function apiResponse(request: Request, pathname: string): Response {
  if (pathname !== "/api/health") {
    return Response.json({ error: "Not found" }, { status: 404, headers });
  }
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, {
      status: 405,
      headers: { ...headers, Allow: "GET" },
    });
  }
  return Response.json({ status: "ok", service: "ginkgo-website" }, { headers });
}
