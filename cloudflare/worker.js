/**
 * Zero-cost Cloudflare Worker reverse proxy for nurpratapkarki.com.np
 * Routes custom domain traffic on Cloudflare DNS to the Google Cloud Run origin.
 *
 * Set UPSTREAM_ORIGIN as a Worker environment variable (e.g. https://your-service.run.app).
 */
export default {
  async fetch(request, env) {
    const upstream = env.UPSTREAM_ORIGIN;
    if (!upstream) {
      return new Response("UPSTREAM_ORIGIN is not configured.", { status: 500 });
    }

    const incomingUrl = new URL(request.url);
    const targetUrl = new URL(incomingUrl.pathname + incomingUrl.search, upstream);

    const headers = new Headers(request.headers);
    headers.set("X-Forwarded-Host", incomingUrl.host);
    headers.set("X-Forwarded-Proto", "https");
    headers.delete("host");

    const proxyRequest = new Request(targetUrl.toString(), {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });

    return fetch(proxyRequest);
  },
};
