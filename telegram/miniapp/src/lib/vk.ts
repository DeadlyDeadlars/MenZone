const API_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:3000';

export interface VkPost {
  id: number;
  text: string;
  date: string;
  image?: string;
}

export async function getVkPosts(count = 10): Promise<VkPost[]> {
  try {
    const res = await fetch(`${API_URL}/vk/posts?count=${count}`);
    return res.json();
  } catch {
    return [];
  }
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}
