import { useIpAddress } from '@/hooks/useIpAddress';
import { Globe } from 'lucide-react';

export const IpBadge = () => {
  const { ip, isLoading } = useIpAddress();

  return (
    <div className="fixed top-2 left-2 z-50 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/80 backdrop-blur-sm border border-border/50 text-[10px] text-muted-foreground font-mono shadow-sm">
      <Globe className="w-3 h-3" />
      {isLoading ? (
        <span className="animate-pulse">...</span>
      ) : (
        <span>{ip || 'N/A'}</span>
      )}
    </div>
  );
};
