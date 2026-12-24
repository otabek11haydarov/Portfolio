const DEFAULT_RENDER_API_URL =
  "https://portfolio-admin-server-q4jg.onrender.com/api/portfolio";

function getUpstreamUrl(): string {
  const env = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env;
  return env?.PORTFOLIO_API_URL || DEFAULT_RENDER_API_URL;
}

export async function GET(): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(getUpstreamUrl(), {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(
        `[api/portfolio] Upstream responded with status ${response.status}`,
      );
      return Response.json(
        { error: "Upstream API error" },
        {
          status: response.status,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    const data: unknown = await response.json();

    // Fresh in Vercel CDN for 5 min; serves cached data instantly for 24h while
    // revalidating Render in the background so cold starts are invisible to users.
    return Response.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(
      "[api/portfolio] Upstream fetch failed or timed out:",
      message,
    );
    return Response.json(
      { error: "Portfolio API timeout" },
      {
        status: 504,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
