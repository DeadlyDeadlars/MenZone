export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'shirts' | 'pants' | 'jackets' | 'accessories';
  image?: string;
  description: string;
}

export const categories = {
  shirts: 'Рубашки',
  pants: 'Брюки',
  jackets: 'Куртки',
  accessories: 'Аксессуары'
} as const;

export const products: Product[] = [
  { id: '1', name: 'Классическая рубашка', price: 3500, category: 'shirts', description: 'Белая хлопковая рубашка' },
  { id: '2', name: 'Джинсы Slim Fit', price: 5900, category: 'pants', description: 'Тёмно-синие джинсы' },
  { id: '3', name: 'Кожаная куртка', price: 15000, category: 'jackets', description: 'Натуральная кожа' },
  { id: '4', name: 'Кожаный ремень', price: 2500, category: 'accessories', description: 'Итальянская кожа' },
  { id: '5', name: 'Льняная рубашка', price: 4200, category: 'shirts', description: 'Летняя рубашка' },
  { id: '6', name: 'Чиносы', price: 4500, category: 'pants', description: 'Бежевые брюки' },
];
