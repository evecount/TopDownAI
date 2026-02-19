export type UserRole = 'admin' | 'client';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarId: string;
  role: UserRole;
  orgId: string;
};

export type Project = {
  id: string;
  name: string;
  status: 'active' | 'archived';
  imageId: string;
  orgId: string;
};

export type AssetType = 'image' | 'blog' | 'menu_description';

export type Asset = {
  id: string;
  projectId: string;
  type: AssetType;
  name: string;
  content: string;
  createdAt: string;
  imageId?: string;
};

export type Client = {
  id: string;
  orgId: string;
  companyName: string;
  adminUserId: string;
  plan: 'basic' | 'premium' | 'enterprise';
  usage: {
    images: number;
    posts: number;
    descriptions: number;
  };
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
};

export type Conversation = {
  id: string;
  participantId: string;
  lastMessageTimestamp: string;
  lastMessageContent: string;
  unreadCount: number;
};

export type DataProductFormat = 'JSON' | 'CSV' | 'ONNX' | 'PyTorch' | 'TensorRT';
