import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import type { RealtimeChannel } from '@supabase/supabase-js';

interface PresenceState {
  user_id: string;
  online_at: string;
}

interface OnlineUsers {
  [userId: string]: boolean;
}

export const usePresence = () => {
  const { user } = useAuth();
  const [onlineUsers, setOnlineUsers] = useState<OnlineUsers>({});
  const channelRef = useRef<RealtimeChannel | null>(null);
  const heartbeatRef = useRef<NodeJS.Timeout | null>(null);

  // Track current user's presence
  const trackPresence = useCallback(async (channel: RealtimeChannel) => {
    if (!user) return;

    try {
      await channel.track({
        user_id: user.id,
        online_at: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error tracking presence:', error);
    }
  }, [user]);

  // Process presence state updates
  const processPresenceState = useCallback((state: Record<string, { user_id?: string }[]>) => {
    const online: OnlineUsers = {};
    
    Object.values(state).forEach((presences) => {
      presences.forEach((presence) => {
        if (presence.user_id) {
          online[presence.user_id] = true;
        }
      });
    });
    
    setOnlineUsers(online);
  }, []);

  useEffect(() => {
    if (!user) {
      setOnlineUsers({});
      return;
    }

    // Create a global presence channel for DM users
    const channel = supabase.channel('dm-presence', {
      config: {
        presence: {
          key: user.id,
        },
      },
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        processPresenceState(state as Record<string, { user_id?: string }[]>);
      })
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        setOnlineUsers(prev => {
          const updated = { ...prev };
          (newPresences as { user_id?: string }[]).forEach((presence) => {
            if (presence.user_id) {
              updated[presence.user_id] = true;
            }
          });
          return updated;
        });
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        setOnlineUsers(prev => {
          const updated = { ...prev };
          (leftPresences as { user_id?: string }[]).forEach((presence) => {
            if (presence.user_id) {
              delete updated[presence.user_id];
            }
          });
          return updated;
        });
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await trackPresence(channel);
          
          // Send heartbeat every 30 seconds to keep presence alive
          heartbeatRef.current = setInterval(() => {
            trackPresence(channel);
          }, 30000);
        }
      });

    channelRef.current = channel;

    // Cleanup on unmount
    return () => {
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
      }
      if (channelRef.current) {
        channelRef.current.untrack();
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [user, trackPresence, processPresenceState]);

  // Check if a specific user is online
  const isUserOnline = useCallback((userId: string): boolean => {
    return !!onlineUsers[userId];
  }, [onlineUsers]);

  return {
    onlineUsers,
    isUserOnline,
  };
};

