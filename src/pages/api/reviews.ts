export const prerender = false;

import type { APIRoute } from 'astro';

const reviews = [
  { id: 1, author: 'Иван Петров', rating: 5, text: 'Отличный магазин!', date: '2026-01-05', status: 'pending' },
  { id: 2, author: 'Алексей Сидоров', rating: 4, text: 'Хороший выбор', date: '2026-01-04', status: 'approved' },
];

export const GET: APIRoute = async ({ cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  return new Response(JSON.stringify(reviews), { status: 200 });
};

export const PATCH: APIRoute = async ({ request, cookies }) => {
  const auth = cookies.get('admin_auth')?.value;
  if (auth !== 'true') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  
  const { id, status } = await request.json();
  const review = reviews.find(r => r.id === id);
  if (review) review.status = status;
  
  return new Response(JSON.stringify(review), { status: 200 });
};
