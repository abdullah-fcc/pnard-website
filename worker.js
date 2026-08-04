// Thin routing shim in front of the static assets. html_handling is set to
// "none" in wrangler.jsonc (so /about.html etc. serve literally instead of
// being 307-redirected to /about), but that also disables the built-in
// "/" -> "index.html" resolution. This Worker only runs for the exact root
// path (see assets.run_worker_first in wrangler.jsonc) to restore that one
// mapping; every other request bypasses this script and is served directly
// from assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
