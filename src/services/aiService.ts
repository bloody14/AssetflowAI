import { Conversation, Message, RAGSource, ActionPreview } from '../types';
import { mockConversations } from '../data/conversations';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const aiService = {
  async getConversations(): Promise<Conversation[]> {
    await delay(200);
    return mockConversations;
  },

  async getConversationById(id: string): Promise<Conversation | undefined> {
    await delay(200);
    return mockConversations.find(c => c.id === id);
  },

  async sendMessage(conversationId: string, content: string): Promise<Message> {
    await delay(1500);
    // Simulate AI response
    const sources: RAGSource[] = [
      { id: 'src-auto-1', type: 'database', title: 'Asset Registry', confidence: 0.95 },
    ];
    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: `Based on the asset database, I can help with your query about "${content}". The relevant asset information has been retrieved from the registry.`,
      timestamp: new Date().toISOString(),
      sources,
    };
  },
};
