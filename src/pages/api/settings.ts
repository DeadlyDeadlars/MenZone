export const prerender = false;

import type { APIRoute } from 'astro';

let settings = {
  siteName: 'MenZone',
  phone: '+7 (XXX) XXX-XX-XX',
  email: 'info@menzone.ru',
  address: 'г. Москва, ул. Примерная, д. 123',
  vkToken: '',
  vkGroupId: ''
};

export const GET: APIRoute = async ({ cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  return new Response(JSON.stringify(settings), { status: 200 });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  
  const data = await request.json();
  settings = { ...settings, ...data };
  
  return new Response(JSON.stringify(settings), { status: 200 });
};
