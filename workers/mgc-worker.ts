import diagnose from "../api/diagnose";
import contact from "../api/contact";

interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/diagnose") return diagnose.fetch(request);
    if (url.pathname === "/api/contact") return contact.fetch(request);
    // /column is the canonical URL (no trailing slash); serve its folder index
    // directly instead of letting the default html_handling 307 it to /column/.
    if (url.pathname === "/column") {
      return env.ASSETS.fetch(new URL("/column/index.html", request.url));
    }
    return env.ASSETS.fetch(request);
  },
};
