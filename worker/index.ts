import { apiResponse } from "./routes/api.ts";

export default {
  fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return apiResponse(request, pathname);
    }
    return new Response(null, { status: 404 });
  },
} satisfies ExportedHandler<Env>;
