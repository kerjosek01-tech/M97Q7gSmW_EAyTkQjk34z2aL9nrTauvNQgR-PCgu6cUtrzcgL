const DESTINATION_URL = "https://lfjub6m2mlcfr6xs-xaxlu9mpwnm8zxpmcea9eapvsub4mhwq6r-gmadwv.pages.dev";

const FACEBOOK_CRAWLERS = /facebookexternalhit|facebot/i;

function noStoreHeaders(extra = {}) {
  return {
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    "Pragma": "no-cache",
    "Expires": "0",
    "X-Content-Type-Options": "nosniff",
    ...extra
  };
}

export async function onRequest({ request, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: noStoreHeaders({ "Allow": "GET, HEAD" })
    });
  }

  const userAgent = request.headers.get("user-agent") || "";

  if (FACEBOOK_CRAWLERS.test(userAgent)) {
    const url = new URL(request.url);

    if (/\.[a-z0-9]{2,8}$/i.test(url.pathname)) {
      return env.ASSETS.fetch(request);
    }

    url.pathname = "/";
    url.search = "";
    url.hash = "";
    const assetRequest = new Request(url.toString(), request);
    const assetResponse = await env.ASSETS.fetch(assetRequest);

    const response = new Response(assetResponse.body, assetResponse);
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  return new Response(null, {
    status: 302,
    headers: noStoreHeaders({
      "Location": DESTINATION_URL
    })
  });
}
