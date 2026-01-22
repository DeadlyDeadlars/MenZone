interface VkPost {
  id: number;
  text: string;
  date: number;
  attachments?: Array<{
    type: string;
    photo?: {
      sizes: Array<{ url: string; type: string }>;
    };
  }>;
}

interface VkResponse {
  response: {
    items: VkPost[];
  };
}

export async function getVkPosts(count: number = 10): Promise<VkPost[]> {
  const token = import.meta.env.VK_ACCESS_TOKEN;
  const groupId = import.meta.env.VK_GROUP_ID;
  
  if (!token || !groupId) {
    console.warn('VK credentials not configured');
    return [];
  }

  try {
    const response = await fetch(
      `https://api.vk.com/method/wall.get?owner_id=-${groupId}&count=${count}&access_token=${token}&v=5.131`
    );
    
    const data: VkResponse = await response.json();
    return data.response?.items || [];
  } catch (error) {
    console.error('Error fetching VK posts:', error);
    return [];
  }
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('ru-RU');
}

export function getPostImage(post: VkPost): string | null {
  const photo = post.attachments?.find(att => att.type === 'photo')?.photo;
  return photo?.sizes?.find(size => size.type === 'x')?.url || null;
}
