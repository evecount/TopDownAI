
import type { User, Client, Project, Asset, Message, Conversation } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Eve', email: 'eve@topdown.ai', avatarId: 'user-1', role: 'admin', orgId: 'org-admin' },
  { id: 'user-2', name: 'John Dough', email: 'john@thebakery.com', avatarId: 'user-2', role: 'client', orgId: 'org-bakery' },
  { id: 'user-3', name: 'Alice', email: 'alice@topdown.ai', avatarId: 'user-3', role: 'admin', orgId: 'org-admin' },
  { id: 'user-4', name: 'Foodie the AI Analyst', email: 'foodie@topdown.ai', avatarId: 'user-4', role: 'admin', orgId: 'org-admin' },
];

export const clients: Client[] = [
  { 
    id: 'client-1', 
    orgId: 'org-bakery', 
    companyName: 'Artisan Bakery Group (SG)', 
    adminUserId: 'user-2', 
    plan: 'premium', 
    usage: { images: 1242, posts: 45, descriptions: 890 } 
  },
  { 
    id: 'client-2', 
    orgId: 'org-cafe', 
    companyName: 'Morning Brew Global', 
    adminUserId: 'user-placeholder', 
    plan: 'basic', 
    usage: { images: 412, posts: 12, descriptions: 134 } 
  },
  { 
    id: 'client-3', 
    orgId: 'org-bistro', 
    companyName: 'Bistro Sentiment Labs', 
    adminUserId: 'user-placeholder', 
    plan: 'enterprise', 
    usage: { images: 12560, posts: 340, descriptions: 5400 } 
  },
];

export const projects: Project[] = [
  { id: 'proj-1', name: 'Dataset Vertical: Baked Goods (Keto)', status: 'active', imageId: 'project-1', orgId: 'org-bakery' },
  { id: 'proj-2', name: 'Consumption Stream: Brunch Intent', status: 'active', imageId: 'project-2', orgId: 'org-bakery' },
  { id: 'proj-3', name: 'Legacy Archive: Q4 Sentiment Study', status: 'archived', imageId: 'project-3', orgId: 'org-bakery' },
];

export const assets: Asset[] = [
  { id: 'node-1', projectId: 'proj-1', type: 'image', name: 'Visual Node: Keto Sourdough', content: '', imageId: 'asset-image-1', createdAt: '2023-06-15' },
  { id: 'node-2', projectId: 'proj-1', type: 'blog', name: 'Synthetic Label: Grain-Free Compliance', content: 'Proprietary analysis indicates 99.2% visual alignment with Keto-compliant grain structures. Training weight adjustment recommended for Q3...', createdAt: '2023-06-16' },
  { id: 'node-3', projectId: 'proj-1', type: 'menu_description', name: 'Audit Trail: Ingredient Vector', content: 'A vibrant mix of grilled peaches, arugula, goat cheese, and a balsamic glaze.', createdAt: '2023-06-14' },
  { id: 'node-4', projectId: 'proj-2', type: 'image', name: 'Visual Node: Avocado Substitute Analysis', content: '', imageId: 'asset-image-2', createdAt: '2023-05-20' },
  { id: 'node-5', projectId: 'proj-2', type: 'menu_description', name: 'Signal: Plant-Based Intent', content: 'Creamy avocado on toasted sourdough, topped with chili flakes and a squeeze of lime.', createdAt: '2023-05-19' },
  { id: 'node-6', projectId: 'proj-3', type: 'image', name: 'Archive Node: Festive Sentiment Capture', content: '', imageId: 'asset-image-3', createdAt: '2022-12-01' },
];

export const messages: Message[] = [
    // John Dough (Client) <-> Eve (Admin)
    { id: 'msg-1', senderId: 'user-2', receiverId: 'user-1', content: 'Eve, the preliminary Keto signals are massive. Can we scale capture to the EU retail nodes by next week? We need that moat solidified before the Q3 procurement cycle.', timestamp: '2023-07-20T10:00:00Z', read: true },
    { id: 'msg-2', senderId: 'user-1', receiverId: 'user-2', content: 'Deployment to EU nodes is already in staging. We are seeing a 99.8% signal accuracy on the new synthetic weights. Your R&D team will have the full inference package by Monday.', timestamp: '2023-07-20T10:01:00Z', read: true },
    { id: 'msg-3', senderId: 'user-2', receiverId: 'user-1', content: 'Incredible. This puts us 6 months ahead of Spoon Guru. Let\'s discuss the white-label API for our partner agencies in the morning.', timestamp: '2023-07-20T10:02:00Z', read: true },
    { id: 'msg-4', senderId: 'user-1', receiverId: 'user-2', content: 'Provisioning the agency-tier keys now. The data value accumulation is already trending 15% above the pilot forecast. This is a high-yield asset.', timestamp: '2023-07-20T10:03:00Z', read: false },
    
    // John Dough (Client) <-> Foodie (AI Analyst) - Direct ML Benefits
    { id: 'msg-11', senderId: 'user-4', receiverId: 'user-2', content: 'Urgant: High-fidelity intent shift detected in your Q3 sourdough segment. Real-time visual mapping indicates a 14% drop in refined sugar tolerance among high-LTV customers.', timestamp: '2023-07-21T10:00:00Z', read: true },
    { id: 'msg-12', senderId: 'user-2', receiverId: 'user-4', content: 'How does this impact the R&D weights for the keto line?', timestamp: '2023-07-21T10:05:00Z', read: true },
    { id: 'msg-13', senderId: 'user-4', receiverId: 'user-2', content: 'Applying this signal to your custom inference model will yield a 22% increase in consumer alignment accuracy. Projected revenue retention value: $1.2M annually. Recommend immediate data capture expansion.', timestamp: '2023-07-21T10:10:00Z', read: false },

    // Internal Admin-AI Conversations (Foodie)
    { id: 'msg-5', senderId: 'user-4', receiverId: 'user-1', content: 'Anomalous consumption intent detected in North-East SG quadrant. 42% surge in Keto-compliance visual markers. This is delicious data.', timestamp: '2023-07-21T08:00:00Z', read: true },
    { id: 'msg-6', senderId: 'user-1', receiverId: 'user-4', content: 'Foodie, is this organic or a marketing signal artifact?', timestamp: '2023-07-21T08:05:00Z', read: true },
    { id: 'msg-7', senderId: 'user-4', receiverId: 'user-1', content: 'Purely organic. 98.4% confidence. This is a pre-market move. I\'ve initiated the \'Alpha Capture\' protocol. Revenue projection for our agency partners: +$2.4M in Q3 data resale value.', timestamp: '2023-07-21T08:10:00Z', read: true },
    { id: 'msg-8', senderId: 'user-1', receiverId: 'user-4', content: 'Lock it in, Foodie. Prepare the white-label weights for the Morning Brew Global team. Let\'s squeeze the value out of this signal.', timestamp: '2023-07-21T08:15:00Z', read: true },

    // Alice-Eve Internal Strategy
    { id: 'msg-9', senderId: 'user-3', receiverId: 'user-1', content: 'Eve, the Singapore Science Park II nodes just went dark. Temporary downlink failure or security breach?', timestamp: '2023-07-21T09:00:00Z', read: true },
    { id: 'msg-10', senderId: 'user-1', receiverId: 'user-3', content: 'Routine encryption cycle. We\'re rotating the SOC2 compliant keys. Back online in T-minus 5 minutes. Security is our secondary moat.', timestamp: '2023-07-21T09:02:00Z', read: true },
];

export const conversations: Conversation[] = [
    // John (Client) see conversations with Eve (Admin) and Foodie (AI)
    { id: 'convo-john-eve', participantId: 'user-1', lastMessageTimestamp: '2023-07-20T10:03:00Z', lastMessageContent: 'Provisioning agency-tier keys now...', unreadCount: 1 },
    { id: 'convo-john-foodie', participantId: 'user-4', lastMessageTimestamp: '2023-07-21T10:10:00Z', lastMessageContent: 'Projected revenue retention value: $1.2M...', unreadCount: 1 },
    
    // Eve (Admin) see conversations with John, Foodie, and Alice
    { id: 'convo-eve-john', participantId: 'user-2', lastMessageTimestamp: '2023-07-20T10:03:00Z', lastMessageContent: 'Provisioning agency-tier keys now...', unreadCount: 0 },
    { id: 'convo-eve-foodie', participantId: 'user-4', lastMessageTimestamp: '2023-07-21T08:15:00Z', lastMessageContent: 'Lock it in, Foodie. Prepare white-label weights...', unreadCount: 0 },
    { id: 'convo-eve-alice', participantId: 'user-3', lastMessageTimestamp: '2023-07-21T09:02:00Z', lastMessageContent: 'Back online in T-minus 5 mins.', unreadCount: 0 },
];

export const getAssetImage = (asset: Asset) => {
    return assets.find(a => a.id === asset.id && a.type === 'image');
}
