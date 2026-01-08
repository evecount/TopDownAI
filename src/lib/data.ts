import type { User, Client, Project, Asset, Message, Conversation } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Eve', email: 'eve@topdown.ai', avatarId: 'user-1', role: 'admin', orgId: 'org-admin' },
  { id: 'user-2', name: 'John Dough', email: 'john@thebakery.com', avatarId: 'user-2', role: 'client', orgId: 'org-bakery' },
  { id: 'user-3', name: 'Alice', email: 'alice@topdown.ai', avatarId: 'user-3', role: 'admin', orgId: 'org-admin' },
];

export const clients: Client[] = [
  { 
    id: 'client-1', 
    orgId: 'org-bakery', 
    companyName: 'The Artisan Bakery', 
    adminUserId: 'user-2', 
    plan: 'premium', 
    usage: { images: 42, posts: 5, descriptions: 112 } 
  },
  { 
    id: 'client-2', 
    orgId: 'org-cafe', 
    companyName: 'Morning Brew Cafe', 
    adminUserId: 'user-placeholder', 
    plan: 'basic', 
    usage: { images: 12, posts: 2, descriptions: 34 } 
  },
  { 
    id: 'client-3', 
    orgId: 'org-bistro', 
    companyName: 'Evening Eats Bistro', 
    adminUserId: 'user-placeholder', 
    plan: 'enterprise', 
    usage: { images: 256, posts: 34, descriptions: 540 } 
  },
];

export const projects: Project[] = [
  { id: 'proj-1', name: 'Summer Menu Launch', status: 'active', imageId: 'project-1', orgId: 'org-bakery' },
  { id: 'proj-2', name: 'Brunch Specials', status: 'active', imageId: 'project-2', orgId: 'org-bakery' },
  { id: 'proj-3', name: 'Holiday Campaign', status: 'archived', imageId: 'project-3', orgId: 'org-bakery' },
];

export const assets: Asset[] = [
  { id: 'asset-1', projectId: 'proj-1', type: 'image', name: 'Grilled Peach Salad', content: '', imageId: 'asset-image-1', createdAt: '2023-06-15' },
  { id: 'asset-2', projectId: 'proj-1', type: 'blog', name: 'Top 5 Summer Dishes', content: 'Our new summer menu is here! Featuring light, refreshing dishes perfect for warm weather. We are excited to introduce our grilled peach salad...', createdAt: '2023-06-16' },
  { id: 'asset-3', projectId: 'proj-1', type: 'menu_description', name: 'Peach Salad Description', content: 'A vibrant mix of grilled peaches, arugula, goat cheese, and a balsamic glaze.', createdAt: '2023-06-14' },
  { id: 'asset-4', projectId: 'proj-2', type: 'image', name: 'Avocado Toast', content: '', imageId: 'asset-image-2', createdAt: '2023-05-20' },
  { id: 'asset-5', projectId: 'proj-2', type: 'menu_description', name: 'Avocado Toast Description', content: 'Creamy avocado on toasted sourdough, topped with chili flakes and a squeeze of lime.', createdAt: '2023-05-19' },
  { id: 'asset-6', projectId: 'proj-3', type: 'image', name: 'Gingerbread Cookies', content: '', imageId: 'asset-image-3', createdAt: '2022-12-01' },
];

export const messages: Message[] = [
    { id: 'msg-1', senderId: 'user-2', receiverId: 'user-1', content: 'Hi Eve, I have a question about the copy engine.', timestamp: '2023-07-20T10:00:00Z', read: true },
    { id: 'msg-2', senderId: 'user-1', receiverId: 'user-2', content: 'Of course, John. How can I help?', timestamp: '2023-07-20T10:01:00Z', read: true },
    { id: 'msg-3', senderId: 'user-2', receiverId: 'user-1', content: 'The generated blog post is great, but can I request a different tone?', timestamp: '2023-07-20T10:02:00Z', read: true },
    { id: 'msg-4', senderId: 'user-1', receiverId: 'user-2', content: 'Absolutely. You can add tone instructions to the prompt. For example, try "Write a blog post about summer salads with a playful and casual tone."', timestamp: '2023-07-20T10:03:00Z', read: false },
];

export const conversations: Conversation[] = [
    { id: 'convo-1', participantId: 'user-2', lastMessageTimestamp: '2023-07-20T10:03:00Z', lastMessageContent: 'Absolutely. You can add tone instructions...', unreadCount: 1 },
    { id: 'convo-2', participantId: 'user-3', lastMessageTimestamp: '2023-07-19T15:30:00Z', lastMessageContent: 'Team sync tomorrow at 10 AM.', unreadCount: 0 },
]

export const getAssetImage = (asset: Asset) => {
    return assets.find(a => a.id === asset.id && a.type === 'image');
}
