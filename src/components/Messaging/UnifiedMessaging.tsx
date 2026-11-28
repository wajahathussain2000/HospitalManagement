'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageSquare, 
  Send,
  Search,
  Plus,
  Users,
  Bell,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Conversation, Message } from '@/entities/Messaging';
import { format } from 'date-fns';

export default function UnifiedMessaging() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const mockConversations: Conversation[] = [
      {
        id: '1',
        type: 'direct',
        participants: [
          { userId: 'U001', userName: 'Dr. Smith', userRole: 'doctor', joinedAt: new Date(), role: 'member', unreadCount: 2 },
          { userId: 'U002', userName: 'Nurse Jane', userRole: 'nurse', joinedAt: new Date(), role: 'member', unreadCount: 0 }
        ],
        lastMessage: {
          id: '1',
          conversationId: '1',
          senderId: 'U001',
          senderName: 'Dr. Smith',
          senderRole: 'doctor',
          recipientId: 'U002',
          recipientName: 'Nurse Jane',
          recipientRole: 'nurse',
          content: 'Can you check on patient P001?',
          type: 'text',
          priority: 'normal',
          read: false,
          sentAt: new Date(Date.now() - 3600000),
          delivered: true,
          deliveredAt: new Date()
        },
        lastMessageAt: new Date(Date.now() - 3600000),
        unreadCount: 2,
        archived: false,
        muted: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    setConversations(mockConversations);
    if (mockConversations.length > 0) {
      setSelectedConversation(mockConversations[0]);
    }
  }, []);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;
    // In real app, send message via API
    setNewMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-200px)] gap-4">
      {/* Conversations List */}
      <Card className="w-1/3">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Messages</CardTitle>
            <Button size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <Input placeholder="Search conversations..." className="mt-2" />
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[calc(100vh-300px)]">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                  selectedConversation?.id === conv.id ? 'bg-secondary' : ''
                }`}
                onClick={() => setSelectedConversation(conv)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium">
                      {conv.type === 'direct' 
                        ? conv.participants.find(p => p.userId !== 'U001')?.userName
                        : conv.subject || 'Group Chat'
                      }
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {conv.lastMessage?.content}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {conv.unreadCount > 0 && (
                      <Badge className="bg-primary text-white">{conv.unreadCount}</Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {conv.lastMessageAt ? format(conv.lastMessageAt, 'HH:mm') : ''}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            <CardHeader>
              <CardTitle>
                {selectedConversation.type === 'direct'
                  ? selectedConversation.participants.find(p => p.userId !== 'U001')?.userName
                  : selectedConversation.subject || 'Group Chat'
                }
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center text-muted-foreground py-8">
                      No messages yet. Start the conversation!
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.senderId === 'U001' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] rounded-lg p-3 ${
                          msg.senderId === 'U001' 
                            ? 'bg-primary text-white' 
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-xs mt-1 ${
                            msg.senderId === 'U001' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {format(msg.sentAt, 'HH:mm')}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="min-h-[60px]"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <Button onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </>
        ) : (
          <CardContent className="flex items-center justify-center h-full">
            <div className="text-center text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select a conversation to start messaging</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}

