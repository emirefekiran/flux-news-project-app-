import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export const useIpAddress = () => {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { session } = useAuth();

  useEffect(() => {
    const fetchIp = async () => {
      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };

        if (session?.access_token) {
          headers['Authorization'] = `Bearer ${session.access_token}`;
        }

        const { data, error } = await supabase.functions.invoke('get-ip', {
          body: { page_path: window.location.pathname },
        });

        if (!error && data?.ip) {
          setIp(data.ip);
        }
      } catch (err) {
        console.error('Failed to fetch IP:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchIp();
  }, [session]);

  return { ip, isLoading };
};
