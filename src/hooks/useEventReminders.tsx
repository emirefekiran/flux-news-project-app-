import { useEffect, useRef, useCallback } from 'react';
import { toast } from 'sonner';

interface Event {
  id: string;
  title: string;
  event_time: string;
  event_date: string | null;
}

export const useEventReminders = (
  events: Event[],
  onEventClick?: (eventId: string) => void
) => {
  const notifiedEvents = useRef<Set<string>>(new Set());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const checkUpcomingEvents = useCallback(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    events.forEach((event) => {
      if (event.event_date !== todayStr) return;
      
      const eventKey = `${event.id}-${event.event_date}-${event.event_time}`;
      if (notifiedEvents.current.has(eventKey)) return;

      const [hours, minutes] = event.event_time.split(':').map(Number);
      const eventTime = new Date(now);
      eventTime.setHours(hours, minutes, 0, 0);

      const diffMs = eventTime.getTime() - now.getTime();
      const diffMinutes = diffMs / (1000 * 60);

      // Notify 10 minutes before
      if (diffMinutes > 0 && diffMinutes <= 10) {
        notifiedEvents.current.add(eventKey);
        toast.info(`Yaklaşan etkinlik: ${event.title}`, {
          description: `${event.event_time} — 10 dakika içinde`,
          duration: 10000,
          action: onEventClick ? {
            label: 'Göster',
            onClick: () => onEventClick(event.id),
          } : undefined,
        });
      }

      // Notify at start time
      if (diffMinutes <= 0 && diffMinutes > -1) {
        const startKey = `${eventKey}-start`;
        if (!notifiedEvents.current.has(startKey)) {
          notifiedEvents.current.add(startKey);
          toast.success(`Etkinlik başlıyor: ${event.title}`, {
            description: `Şimdi — ${event.event_time}`,
            duration: 15000,
            action: onEventClick ? {
              label: 'Göster',
              onClick: () => onEventClick(event.id),
            } : undefined,
          });
        }
      }
    });
  }, [events, onEventClick]);

  useEffect(() => {
    // Check immediately
    checkUpcomingEvents();

    // Check every minute
    intervalRef.current = setInterval(checkUpcomingEvents, 60000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [checkUpcomingEvents]);

  // Reset notifications at midnight
  useEffect(() => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const msUntilMidnight = midnight.getTime() - now.getTime();

    const midnightTimeout = setTimeout(() => {
      notifiedEvents.current.clear();
    }, msUntilMidnight);

    return () => clearTimeout(midnightTimeout);
  }, []);

  return { checkUpcomingEvents };
};
