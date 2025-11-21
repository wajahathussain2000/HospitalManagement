export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  recipientId: string;
  recipientName: string;
  recipientRole: string;
  subject?: string;
  content: string;
  type: 'text' | 'file' | 'system' | 'alert';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  attachments?: MessageAttachment[];
  read: boolean;
  readAt?: Date;
  sentAt: Date;
  delivered: boolean;
  deliveredAt?: Date;
  repliedTo?: string; // Message ID
  threadId?: string; // For threaded conversations
}

export interface Conversation {
  id: string;
  type: 'direct' | 'group' | 'patient' | 'system';
  participants: ConversationParticipant[];
  subject?: string;
  lastMessage?: Message;
  lastMessageAt?: Date;
  unreadCount: number;
  archived: boolean;
  muted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConversationParticipant {
  userId: string;
  userName: string;
  userRole: string;
  joinedAt: Date;
  leftAt?: Date;
  role: 'owner' | 'admin' | 'member';
  unreadCount: number;
  lastReadAt?: Date;
}

export interface MessageAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'alert' | 'reminder' | 'system' | 'emergency';
  title: string;
  message: string;
  priority: 'low' | 'normal' | 'high' | 'urgent' | 'critical';
  category: 'clinical' | 'administrative' | 'billing' | 'system' | 'other';
  read: boolean;
  readAt?: Date;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: { [key: string]: any };
  createdAt: Date;
  expiresAt?: Date;
}

export interface NotificationPreference {
  userId: string;
  channels: {
    inApp: boolean;
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  categories: {
    [category: string]: {
      enabled: boolean;
      channels: {
        inApp: boolean;
        email: boolean;
        sms: boolean;
        push: boolean;
      };
    };
  };
  quietHours?: {
    enabled: boolean;
    start: string; // HH:mm
    end: string; // HH:mm
    timezone: string;
  };
  updatedAt: Date;
}

export interface EscalationRule {
  id: string;
  name: string;
  trigger: {
    type: 'unread_message' | 'no_response' | 'critical_alert' | 'custom';
    conditions: { [key: string]: any };
  };
  escalation: {
    levels: EscalationLevel[];
  };
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface EscalationLevel {
  level: number;
  delay: number; // Minutes
  action: 'notify' | 'assign' | 'escalate' | 'alert';
  recipients: string[]; // User IDs or roles
  message?: string;
}

