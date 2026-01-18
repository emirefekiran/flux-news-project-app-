import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

interface Profile {
  user_id: string;
  username: string;
  avatar_url: string | null;
}

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  reply_to_id: string | null;
  created_at: string;
  is_deleted: boolean;
  reply_to?: Message | null;
}

interface Conversation {
  id: string;
  user1_id: string;
  user2_id: string;
  created_at: string;
  updated_at: string;
  other_user?: Profile;
  last_message?: Message;
}

export const useDM = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [deletedConversationIds, setDeletedConversationIds] = useState<string[]>([]);

  // Fetch deleted conversations for current user
  const fetchDeletedConversations = useCallback(async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('dm_deleted_conversations')
      .select('conversation_id')
      .eq('user_id', user.id);
    
    if (data) {
      setDeletedConversationIds(data.map(d => d.conversation_id));
    }
  }, [user]);

  // Fetch all conversations
  const fetchConversations = useCallback(async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      await fetchDeletedConversations();
      
      const { data: convos, error } = await supabase
        .from('dm_conversations')
        .select('*')
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
        .order('updated_at', { ascending: false });

      if (error) throw error;

      // Filter out deleted conversations
      const activeConvos = convos?.filter(c => !deletedConversationIds.includes(c.id)) || [];

      // Fetch other user profiles and last messages
      const enrichedConvos = await Promise.all(
        activeConvos.map(async (conv) => {
          const otherUserId = conv.user1_id === user.id ? conv.user2_id : conv.user1_id;
          
          // Get other user's profile
          const { data: profileData } = await supabase
            .from('profiles')
            .select('user_id, username, avatar_url')
            .eq('user_id', otherUserId)
            .single();

          // Get last message
          const { data: lastMsgData } = await supabase
            .from('dm_messages')
            .select('*')
            .eq('conversation_id', conv.id)
            .eq('is_deleted', false)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

          return {
            ...conv,
            other_user: profileData || undefined,
            last_message: lastMsgData || undefined,
          };
        })
      );

      setConversations(enrichedConvos);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user, deletedConversationIds, fetchDeletedConversations]);

  // Fetch messages for a conversation
  const fetchMessages = useCallback(async (conversationId: string) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('dm_messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching messages:', error);
      return;
    }

    // Fetch reply_to messages
    const messagesWithReplies = await Promise.all(
      (data || []).map(async (msg) => {
        if (msg.reply_to_id) {
          const { data: replyData } = await supabase
            .from('dm_messages')
            .select('*')
            .eq('id', msg.reply_to_id)
            .single();
          return { ...msg, reply_to: replyData };
        }
        return { ...msg, reply_to: null };
      })
    );

    setMessages(messagesWithReplies);
  }, [user]);

  // Start or get existing conversation
  const startConversation = useCallback(async (otherUserId: string): Promise<Conversation | null> => {
    if (!user) return null;

    // Check if conversation already exists
    const { data: existing } = await supabase
      .from('dm_conversations')
      .select('*')
      .or(`and(user1_id.eq.${user.id},user2_id.eq.${otherUserId}),and(user1_id.eq.${otherUserId},user2_id.eq.${user.id})`)
      .single();

    if (existing) {
      // Remove from deleted if it was deleted
      await supabase
        .from('dm_deleted_conversations')
        .delete()
        .eq('conversation_id', existing.id)
        .eq('user_id', user.id);
      
      return existing;
    }

    // Create new conversation
    const { data: newConvo, error } = await supabase
      .from('dm_conversations')
      .insert({
        user1_id: user.id,
        user2_id: otherUserId,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating conversation:', error);
      return null;
    }

    return newConvo;
  }, [user]);

  // Send a message
  const sendMessage = useCallback(async (content: string, replyToId?: string) => {
    if (!user || !activeConversation) return;

    const { error } = await supabase
      .from('dm_messages')
      .insert({
        conversation_id: activeConversation.id,
        sender_id: user.id,
        content,
        reply_to_id: replyToId || null,
      });

    if (error) {
      console.error('Error sending message:', error);
      return;
    }

    // Update conversation's updated_at
    await supabase
      .from('dm_conversations')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', activeConversation.id);

    await fetchMessages(activeConversation.id);
  }, [user, activeConversation, fetchMessages]);

  // Delete a message (for me only)
  const deleteMessage = useCallback(async (messageId: string) => {
    if (!user) return;

    const { error } = await supabase
      .from('dm_messages')
      .update({ is_deleted: true })
      .eq('id', messageId)
      .eq('sender_id', user.id);

    if (error) {
      console.error('Error deleting message:', error);
      return;
    }

    if (activeConversation) {
      await fetchMessages(activeConversation.id);
    }
  }, [user, activeConversation, fetchMessages]);

  // Delete conversation (for me only)
  const deleteConversation = useCallback(async (conversationId: string) => {
    if (!user) return;

    const { error } = await supabase
      .from('dm_deleted_conversations')
      .insert({
        conversation_id: conversationId,
        user_id: user.id,
      });

    if (error) {
      console.error('Error deleting conversation:', error);
      return;
    }

    setConversations(prev => prev.filter(c => c.id !== conversationId));
    if (activeConversation?.id === conversationId) {
      setActiveConversation(null);
      setMessages([]);
    }
  }, [user, activeConversation]);

  // Search users
  const searchUsers = useCallback(async (query: string): Promise<Profile[]> => {
    if (!user || query.length < 2) return [];

    const { data, error } = await supabase
      .from('profiles')
      .select('user_id, username, avatar_url')
      .ilike('username', `%${query}%`)
      .neq('user_id', user.id)
      .limit(10);

    if (error) {
      console.error('Error searching users:', error);
      return [];
    }

    return data || [];
  }, [user]);

  // Subscribe to realtime messages
  useEffect(() => {
    if (!activeConversation) return;

    const channel = supabase
      .channel(`messages:${activeConversation.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'dm_messages',
          filter: `conversation_id=eq.${activeConversation.id}`,
        },
        () => {
          fetchMessages(activeConversation.id);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeConversation, fetchMessages]);

  // Initial fetch
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  return {
    conversations,
    activeConversation,
    messages,
    isLoading,
    setActiveConversation,
    fetchConversations,
    fetchMessages,
    startConversation,
    sendMessage,
    deleteMessage,
    deleteConversation,
    searchUsers,
  };
};
