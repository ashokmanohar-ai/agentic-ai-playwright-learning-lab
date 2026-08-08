import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { randomUUID } from 'node:crypto';

interface Todo { id: string; title: string; completed: boolean }
interface Order { id: string; item: string; quantity: number; status: string }

const todos = new Map<string, Todo>();
const orders = new Map<string, Order>();
const port = Number(process.env.PORT ?? 4173);

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(Buffer.from(chunk));
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
}

function page(body: string, title: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><style>
  body{font-family:system-ui,sans-serif;max-width:760px;margin:3rem auto;padding:0 1rem;color:#172033}nav{display:flex;gap:1rem;margin-bottom:2rem}label{display:block;margin:.8rem 0}input{display:block;padding:.55rem;width:100%;max-width:360px}button,a.button{padding:.6rem 1rem;background:#155eef;color:white;border:0;border-radius:.35rem;text-decoration:none;cursor:pointer}.card{border:1px solid #d5d9e2;border-radius:.5rem;padding:1rem;margin:.8rem 0}.error{color:#b42318}.success{color:#067647}</style></head><body><nav><a href="/">Home</a><a href="/shop">Shop</a><a href="/cart" aria-label="Cart">Cart</a></nav>${body}</body></html>`;
}

function html(response: ServerResponse, body: string, title: string): void {
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  response.end(page(body, title));
}

const server = createServer(async (request, response) => {
  const method = request.method ?? 'GET';
  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? `127.0.0.1:${port}`}`);

  if (url.pathname === '/health') return sendJson(response, 200, { status: 'ok' });

  if (method === 'POST' && url.pathname === '/api/login') {
    const body = await readJson(request);
    return body.email === 'learner@example.com' && body.password === 'Playwright123!'
      ? sendJson(response, 200, { token: 'training-token', user: { name: 'Playwright Learner' } })
      : sendJson(response, 401, { error: 'Invalid credentials' });
  }

  if (method === 'GET' && url.pathname === '/api/todos') return sendJson(response, 200, [...todos.values()]);
  if (method === 'POST' && url.pathname === '/api/todos') {
    const body = await readJson(request);
    if (typeof body.title !== 'string' || body.title.trim() === '') return sendJson(response, 400, { error: 'title is required' });
    const todo: Todo = { id: randomUUID(), title: body.title, completed: false };
    todos.set(todo.id, todo);
    return sendJson(response, 201, todo);
  }

  const todoMatch = url.pathname.match(/^\/api\/todos\/([^/]+)$/);
  if (todoMatch && method === 'DELETE') {
    const id = todoMatch[1] ?? '';
    return sendJson(response, todos.delete(id) ? 204 : 404, todos.has(id) ? {} : { status: 'deleted' });
  }

  if (method === 'POST' && url.pathname === '/api/orders') {
    const body = await readJson(request);
    if (typeof body.item !== 'string' || typeof body.quantity !== 'number' || body.quantity < 1) {
      return sendJson(response, 400, { error: 'valid item and quantity are required' });
    }
    const order: Order = { id: randomUUID(), item: body.item, quantity: body.quantity, status: 'confirmed' };
    orders.set(order.id, order);
    return sendJson(response, 201, order);
  }

  if (method === 'GET' && url.pathname.startsWith('/api/orders/')) {
    const id = url.pathname.split('/').at(-1) ?? '';
    const order = orders.get(id);
    return order ? sendJson(response, 200, order) : sendJson(response, 404, { error: 'Order not found' });
  }

  if (url.pathname === '/') {
    return html(response, '<h1>Agentic Playwright Learning Store</h1><p>A deterministic local application for safe UI, API, and end-to-end practice.</p><a class="button" href="/login">Start learning</a>', 'Learning Store');
  }
  if (url.pathname === '/login') {
    return html(response, `<h1>Sign in</h1><form id="login"><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" required></label><button>Sign in</button><p id="message" role="alert"></p></form><script>
      document.querySelector('#login').addEventListener('submit', async event => { event.preventDefault(); const form = new FormData(event.target); const result = await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(form))}); if(result.ok){location.href='/shop'}else{document.querySelector('#message').textContent='Invalid credentials'} });
    </script>`, 'Sign in');
  }
  if (url.pathname === '/shop') {
    return html(response, `<h1>Products</h1><article class="card"><h2>Automation Backpack</h2><p>₹2,499</p><button data-testid="add-backpack">Add to cart</button><p id="status" role="status"></p></article><script>document.querySelector('[data-testid="add-backpack"]').addEventListener('click',()=>{localStorage.setItem('cart','Automation Backpack');document.querySelector('#status').textContent='Added to cart'})</script>`, 'Products');
  }
  if (url.pathname === '/cart') {
    return html(response, `<h1>Your cart</h1><div id="cart"></div><button id="checkout">Checkout</button><script>const item=localStorage.getItem('cart');document.querySelector('#cart').textContent=item??'Your cart is empty';document.querySelector('#checkout').addEventListener('click',async()=>{if(!item)return;const result=await fetch('/api/orders',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({item,quantity:1})});const order=await result.json();location.href='/confirmation?id='+order.id})</script>`, 'Cart');
  }
  if (url.pathname === '/confirmation') {
    return html(response, `<h1>Order confirmed</h1><p class="success">Thank you. Your order ID is <span data-testid="order-id">${url.searchParams.get('id') ?? ''}</span>.</p>`, 'Order confirmed');
  }

  response.writeHead(404, { 'content-type': 'text/plain' });
  response.end('Not found');
});

server.listen(port, '127.0.0.1', () => console.log(`Learning app listening on http://127.0.0.1:${port}`));

function shutdown(): void { server.close(() => process.exit(0)); }
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
