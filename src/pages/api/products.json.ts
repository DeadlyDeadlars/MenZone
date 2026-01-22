import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

export const GET: APIRoute = async () => {
  try {
    // Путь к JSON файлу из PHP админки
    const productsFile = path.join(process.cwd(), 'api', 'data', 'products.json');
    
    // Проверяем существование файла
    if (!fs.existsSync(productsFile)) {
      return new Response(JSON.stringify([]), {
        status: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    // Читаем данные
    const data = fs.readFileSync(productsFile, 'utf-8');
    const products = JSON.parse(data);

    return new Response(JSON.stringify(products), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to load products' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};
