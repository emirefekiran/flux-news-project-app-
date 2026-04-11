import { useState, useEffect } from 'react';

export const useIpAddress = () => {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIp = async () => {
      try {
        const res = await fetch('https://api.ipify.org?format=json');
        const data = await res.json();
        setIp(data.ip || null);
      } catch {
        // Fallback API
        try {
          const res = await fetch('https://api64.ipify.org?format=json');
          const data = await res.json();
          setIp(data.ip || null);
        } catch {
          setIp(null);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchIp();
  }, []);

  return { ip, isLoading };
};
