import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { Shield, RefreshCw, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

// Admin user IDs - add your user_id here
const ADMIN_USER_IDS = [
  // Will be populated after we know the admin's user_id
];

interface IpLog {
  id: string;
  user_id: string | null;
  ip_address: string;
  user_agent: string | null;
  page_path: string | null;
  username: string | null;
  created_at: string;
}

const AdminIpLogs = () => {
  const { user, isLoading: authLoading } = useAuth();
  const [logs, setLogs] = useState<IpLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const isAdmin = user && ADMIN_USER_IDS.includes(user.id);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      // Use service role via edge function to bypass RLS
      const { data, error } = await supabase.functions.invoke('get-ip-logs', {
        body: {},
      });

      if (!error && data?.logs) {
        setLogs(data.logs);
      }
    } catch (err) {
      console.error('Failed to fetch IP logs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchLogs();
    }
  }, [isAdmin]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Shield className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold text-foreground">IP Logları</h1>
          <Button variant="outline" size="sm" onClick={fetchLogs} className="ml-auto">
            <RefreshCw className="w-4 h-4 mr-1" />
            Yenile
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            Henüz log kaydı yok
          </div>
        ) : (
          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-border">
              <span>Kullanıcı</span>
              <span>IP Adresi</span>
              <span>Sayfa</span>
              <span>Tarih</span>
            </div>
            {logs.map((log) => (
              <div
                key={log.id}
                className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-3 py-2.5 rounded-lg bg-card border border-border/50 text-sm"
              >
                <span className="text-foreground font-medium truncate">
                  {log.username || 'Anonim'}
                </span>
                <span className="font-mono text-muted-foreground text-xs">
                  {log.ip_address}
                </span>
                <span className="text-muted-foreground truncate">
                  {log.page_path || '/'}
                </span>
                <span className="text-muted-foreground text-xs whitespace-nowrap">
                  {new Date(log.created_at).toLocaleString('tr-TR')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminIpLogs;
