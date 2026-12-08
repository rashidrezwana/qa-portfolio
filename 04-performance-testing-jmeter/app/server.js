// Small shop API used as the system under test. Runs locally, no dependencies.
// Load tests must only target systems you own or have permission to test.
const http = require('http');

const PORT = Number(process.env.PORT || 3080);
const products = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: 100 + i * 25,
  stock: 50,
}));
let nextOrderId = 1;

// Simulated processing time, so response times look like a real service
const work = (min, max) => new Promise((r) => setTimeout(r, min + Math.random() * (max - min)));

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch { resolve(null); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { status: 'ok' });

  if (req.method === 'GET' && url.pathname === '/api/products') {
    await work(20, 60);
    return send(res, 200, products);
  }

  const match = url.pathname.match(/^\/api\/products\/(\d+)$/);
  if (req.method === 'GET' && match) {
    await work(10, 40);
    const product = products.find((p) => p.id === Number(match[1]));
    return product ? send(res, 200, product) : send(res, 404, { error: 'Product not found' });
  }

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    const body = await readJson(req);
    await work(60, 160);
    if (!body || !Number.isInteger(body.productId) || !Number.isInteger(body.quantity) || body.quantity < 1) {
      return send(res, 400, { error: 'productId and quantity (1 or more) are required' });
    }
    if (!products.some((p) => p.id === body.productId)) return send(res, 404, { error: 'Product not found' });
    return send(res, 201, { orderId: nextOrderId++, ...body, status: 'confirmed' });
  }

  send(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => console.log(`Shop API listening on http://localhost:${PORT}`));
