import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Send, Search, MoreVertical, Reply, Trash2, User, MessageSquare, Info, Plus, Image, FileText, Mic, Copy } from 'lucide-react';
import { useDM } from '@/hooks/useDM';
import { useAuth } from '@/hooks/useAuth';
import { usePresence } from '@/hooks/usePresence';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Online status indicator component
const OnlineIndicator = ({ isOnline, size = 'sm' }: { isOnline: boolean; size?: 'sm' | 'md' }) => {
  const sizeClass = size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3';
  return (
    <span
      className={cn(
        sizeClass,
        'rounded-full border-2 border-background absolute bottom-0 right-0',
        isOnline ? 'bg-green-500' : 'bg-muted-foreground/50'
      )}
      title={isOnline ? 'Online' : 'Offline'}
    />
  );
};

interface Profile {
  user_id: string;
  username: string;
  avatar_url: string | null;
}

export const DMInbox = ({ onOpenChat }: { onOpenChat: (conversationId: string) => void }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { isUserOnline } = usePresence();
  const { conversations, isLoading, startConversation, deleteConversation, searchUsers, setActiveConversation, fetchMessages } = useDM();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Profile[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      setIsSearching(true);
      const results = await searchUsers(query);
      setSearchResults(results);
      setIsSearching(false);
    } else {
      setSearchResults([]);
    }
  };

  const handleStartChat = async (otherUserId: string) => {
    const conv = await startConversation(otherUserId);
    if (conv) {
      // Fetch the other user's profile to add to conversation
      const profile = searchResults.find(p => p.user_id === otherUserId);
      if (profile) {
        setActiveConversation({ ...conv, other_user: profile });
      } else {
        setActiveConversation(conv);
      }
      await fetchMessages(conv.id);
      onOpenChat(conv.id);
    }
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleOpenConversation = async (conv: typeof conversations[0]) => {
    setActiveConversation(conv);
    await fetchMessages(conv.id);
    onOpenChat(conv.id);
  };

  const handleDeleteConversation = async (e: React.MouseEvent, convId: string) => {
    e.stopPropagation();
    await deleteConversation(convId);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">{t('dm.title', 'Mesajlar')}</h2>
      </div>

      {/* Search Bar at Top */}
      <div className="p-3 border-b border-border bg-card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={t('dm.searchUsers', 'Kullanıcı ara...')}
            className="pl-10 bg-muted border-0 rounded-full"
          />
        </div>
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="border-b border-border bg-card">
          <p className="px-4 py-2 text-xs text-muted-foreground font-medium uppercase">
            {t('dm.searchResults', 'Arama Sonuçları')}
          </p>
          {searchResults.map((profile) => (
            <div
              key={profile.user_id}
              className="flex items-center gap-3 p-4 hover:bg-muted cursor-pointer transition-colors"
              onClick={() => handleStartChat(profile.user_id)}
            >
              <div className="relative w-10 h-10 rounded-full bg-muted overflow-hidden flex-shrink-0">
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                )}
                <OnlineIndicator isOnline={isUserOnline(profile.user_id)} />
              </div>
              <span className="font-medium text-foreground">@{profile.username}</span>
            </div>
          ))}
        </div>
      )}

      {/* Conversations List */}
      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="p-4 text-center text-muted-foreground">
            {t('loading', 'Yükleniyor...')}
          </div>
        ) : conversations.length === 0 ? (
          <div className="p-8 text-center">
            <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground">{t('dm.noConversations', 'Henüz mesaj yok')}</p>
            <p className="text-sm text-muted-foreground mt-1">{t('dm.startConversationHint', 'Yukarıdan kullanıcı arayarak sohbet başlatın')}</p>
          </div>
        ) : (
          conversations.map((conv) => (
            <div
              key={conv.id}
              className="flex items-center gap-3 p-4 hover:bg-muted cursor-pointer transition-colors border-b border-border/50"
              onClick={() => handleOpenConversation(conv)}
            >
              <div className="relative w-12 h-12 rounded-full bg-muted overflow-hidden flex-shrink-0">
                {conv.other_user?.avatar_url ? (
                  <img src={conv.other_user.avatar_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <User className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
                {conv.other_user && <OnlineIndicator isOnline={isUserOnline(conv.other_user.user_id)} size="md" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">
                  @{conv.other_user?.username || 'Unknown'}
                </p>
                <p className="text-sm text-muted-foreground truncate">
                  {conv.last_message?.is_deleted
                    ? t('dm.messageDeleted', 'Bu mesaj silindi')
                    : conv.last_message?.content || t('dm.noMessages', 'Mesaj yok')}
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={(e) => handleDeleteConversation(e as any, conv.id)}
                    className="text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t('dm.deleteConversation', 'Sohbeti sil')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))
        )}
      </ScrollArea>
    </div>
  );
};

export const DMChat = ({ onBack }: { onBack: () => void }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { isUserOnline } = usePresence();
  const { activeConversation, messages, sendMessage, deleteMessage } = useDM();
  const [messageText, setMessageText] = useState('');
  const [replyTo, setReplyTo] = useState<typeof messages[0] | null>(null);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!messageText.trim()) return;
    await sendMessage(messageText.trim(), replyTo?.id);
    setMessageText('');
    setReplyTo(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const scrollToMessage = (messageId: string) => {
    const element = document.getElementById(`message-${messageId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.classList.add('ring-2', 'ring-primary');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-primary');
      }, 2000);
    }
  };

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success(t('dm.messageCopied', 'Mesaj kopyalandı'));
  };

  if (!activeConversation) return null;

  const otherUser = activeConversation.other_user;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="h-8 w-8">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="relative w-10 h-10 rounded-full bg-muted overflow-hidden flex-shrink-0">
            {otherUser?.avatar_url ? (
              <img src={otherUser.avatar_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary/10">
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
            )}
            {otherUser && <OnlineIndicator isOnline={isUserOnline(otherUser.user_id)} />}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-foreground">@{otherUser?.username || 'Unknown'}</span>
            <span className="text-xs text-muted-foreground">
              {otherUser && isUserOnline(otherUser.user_id) ? t('dm.online', 'Çevrimiçi') : t('dm.offline', 'Çevrimdışı')}
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Info className="h-5 w-5" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">{t('dm.noMessages', 'Mesaj yok')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg) => {
              const isOwn = msg.sender_id === user?.id;
              const isDeleted = msg.is_deleted;

              return (
                <div
                  key={msg.id}
                  id={`message-${msg.id}`}
                  className={cn(
                    'flex transition-all duration-300',
                    isOwn ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div className={cn('max-w-[75%] group', isOwn ? 'items-end' : 'items-start')}>
                    {/* Reply Preview */}
                    {msg.reply_to && !msg.reply_to.is_deleted && (
                      <div
                        className="text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-t-lg cursor-pointer hover:bg-muted mb-0.5"
                        onClick={() => scrollToMessage(msg.reply_to!.id)}
                      >
                        <Reply className="inline h-3 w-3 mr-1" />
                        {msg.reply_to.content.substring(0, 50)}
                        {msg.reply_to.content.length > 50 ? '...' : ''}
                      </div>
                    )}

                    <div
                      className={cn(
                        'px-4 py-2 rounded-2xl relative',
                        isOwn
                          ? 'bg-primary text-primary-foreground rounded-br-sm'
                          : 'bg-muted text-foreground rounded-bl-sm',
                        isDeleted && 'opacity-50 italic'
                      )}
                    >
                      {isDeleted ? (
                        <span className="text-muted-foreground">{t('dm.messageDeleted', 'Bu mesaj silindi')}</span>
                      ) : (
                        <>
                          <p className="text-sm break-words">{msg.content}</p>
                          
                          {/* Message Actions */}
                          <div className={cn(
                            'absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1',
                            isOwn ? '-left-20' : '-right-20'
                          )}>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => setReplyTo(msg)}
                              title={t('dm.reply', 'Yanıtla')}
                            >
                              <Reply className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => handleCopyMessage(msg.content)}
                              title={t('dm.copy', 'Kopyala')}
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                            {isOwn && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-destructive"
                                onClick={() => deleteMessage(msg.id)}
                                title={t('dm.deleteForMe', 'Benim için sil')}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-1 px-2">
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </ScrollArea>

      {/* Reply Preview */}
      {replyTo && (
        <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 border-t border-border">
          <Reply className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground truncate flex-1">
            {replyTo.content.substring(0, 50)}{replyTo.content.length > 50 ? '...' : ''}
          </span>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setReplyTo(null)}>
            <span className="text-lg leading-none">&times;</span>
          </Button>
        </div>
      )}

      {/* Input */}
      <div className="flex items-center gap-2 p-4 border-t border-border bg-card">
        <Popover open={showAttachMenu} onOpenChange={setShowAttachMenu}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full flex-shrink-0">
              <Plus className="h-5 w-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-48 p-2">
            <div className="space-y-1">
              <Button variant="ghost" className="w-full justify-start gap-2 h-10" onClick={() => setShowAttachMenu(false)}>
                <Image className="h-4 w-4" />
                {t('dm.attachPhoto', 'Fotoğraf/Video')}
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2 h-10" onClick={() => setShowAttachMenu(false)}>
                <FileText className="h-4 w-4" />
                {t('dm.attachFile', 'Dosya')}
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2 h-10" onClick={() => setShowAttachMenu(false)}>
                <Mic className="h-4 w-4" />
                {t('dm.attachVoice', 'Ses')}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
        
        <div className="flex-1">
          <Input
            ref={inputRef}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t('dm.typeMessage', 'Mesaj yaz...')}
            className="bg-muted border-0 rounded-full"
          />
        </div>
        
        <Button
          size="icon"
          onClick={handleSend}
          disabled={!messageText.trim()}
          className="rounded-full h-10 w-10 flex-shrink-0"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export const DMSystem = ({ onClose }: { onClose?: () => void }) => {
  const [view, setView] = useState<'inbox' | 'chat'>('inbox');

  return (
    <div className="h-full">
      {view === 'inbox' ? (
        <DMInbox onOpenChat={() => setView('chat')} />
      ) : (
        <DMChat onBack={() => setView('inbox')} />
      )}
    </div>
  );
};
