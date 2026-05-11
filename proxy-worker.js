const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

    const url = new URL(req.url);
    const ids = url.searchParams.get('ids') || '';
    const path = url.pathname;

    let upstream;
    if (path === '/metar') {
      upstream = `https://aviationweather.gov/api/data/metar?ids=${encodeURIComponent(ids)}&format=json&hours=2`;
    } else if (path === '/airport') {
      upstream = `https://aviationweather.gov/api/data/airport?ids=${encodeURIComponent(ids)}&format=json`;
    } else {
      return new Response('Not found', { status: 404, headers: CORS });
    }

    const res = await fetch(upstream);
    const body = await res.text();
    return new Response(body, {
      status: res.status,
      headers: { ...CORS, 'Content-Type': 'application/json' },
    });
  },
};
