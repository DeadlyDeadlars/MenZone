export const prerender = false;

import type { APIRoute } from 'astro';

const products = [
  { id: 1, name: 'Классическая рубашка', category: 'Рубашки', price: 3500, status: 'available' },
  { id: 2, name: 'Джинсы slim fit', category: 'Брюки', price: 4500, status: 'available' },
];

export const GET: APIRoute = async ({ cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  return new Response(JSON.stringify(products), { status: 200 });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  
  const data = await request.json();
  const newProduct = { id: Date.now(), ...data, status: 'available' };
  products.push(newProduct);
  
  return new Response(JSON.stringify(newProduct), { status: 201 });
};

export const DELETE: APIRoute = async ({ request, cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  
  const { id } = await request.json();
  const index = products.findIndex(p => p.id === id);
  if (index > -1) products.splice(index, 1);
  
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};
