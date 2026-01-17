import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Camera,
  MoreHorizontal,
  FileText,
  Calendar,
  Clock,
  Bookmark,
  Plus,
  Trash2,
  Edit2,
  LogOut,
  Lock,
  ChevronDown,
  ChevronRight,
  X,
  Menu,
  Search,
  Bold,
  Italic,
  List,
  CheckSquare,
  Globe,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useSavedArticles } from "@/hooks/useSavedArticles";
import { useEventReminders } from "@/hooks/useEventReminders";
import { useIsMobile } from "@/hooks/use-mobile";
import { useLanguage, SUPPORTED_LANGUAGES } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { RichTextRenderer } from "@/components/RichTextRenderer";

interface Note {
  id: string;
  title: string;
  content: string | null;
  is_active: boolean | null;
  created_at: string;
}

interface Event {
  id: string;
  title: string;
  event_time: string;
  event_date: string | null;
  icon: string | null;
}

const SidebarContent = ({ 
  onClose,
  highlightedEventId,
  setHighlightedEventId
}: { 
  onClose?: () => void;
  highlightedEventId: string | null;
  setHighlightedEventId: (id: string | null) => void;
}) => {
  const navigate = useNavigate();
  const { user, profile, signOut, refreshProfile } = useAuth();
  const { savedArticles, unsaveArticle } = useSavedArticles();
  const { currentLanguage, changeLanguage, languages } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Section states
  const [notesOpen, setNotesOpen] = useState(true);
  const [calendarOpen, setCalendarOpen] = useState(true);
  const [eventsOpen, setEventsOpen] = useState(true);
  const [savedOpen, setSavedOpen] = useState(true);

  // Data states
  const [notes, setNotes] = useState<Note[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [noteSearchQuery, setNoteSearchQuery] = useState("");

  // Modal states
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isNoteExpandedOpen, setIsNoteExpandedOpen] = useState(false);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [expandedNote, setExpandedNote] = useState<Note | null>(null);

  // Form states
  const [newUsername, setNewUsername] = useState(profile?.username || "");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);

  // Auto-save state
  const [autoSaveStatus, setAutoSaveStatus] = useState<"saved" | "saving" | "unsaved">("saved");
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Event reminder callback
  const handleEventReminderClick = useCallback((eventId: string) => {
    setEventsOpen(true);
    setHighlightedEventId(eventId);
    // Find the event and set the correct date
    const event = events.find(e => e.id === eventId);
    if (event?.event_date) {
      setSelectedDate(new Date(event.event_date));
    }
    // Clear highlight after 3 seconds
    setTimeout(() => setHighlightedEventId(null), 3000);
  }, [events, setHighlightedEventId]);

  // Use event reminders hook
  useEventReminders(events, handleEventReminderClick);

  // Fetch notes and events
  useEffect(() => {
    if (user) {
      fetchNotes();
      fetchEvents();
    }
  }, [user]);

  // Update form when profile changes
  useEffect(() => {
    if (profile) {
      setNewUsername(profile.username);
      setAvatarPreview(profile.avatar_url);
    }
  }, [profile]);

  // Update selected language when currentLanguage changes
  useEffect(() => {
    setSelectedLanguage(currentLanguage);
  }, [currentLanguage]);

  // Auto-save for expanded note
  useEffect(() => {
    if (!expandedNote || !isNoteExpandedOpen) return;

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    if (noteTitle !== expandedNote.title || noteContent !== (expandedNote.content || "")) {
      setAutoSaveStatus("unsaved");
      autoSaveTimerRef.current = setTimeout(async () => {
        setAutoSaveStatus("saving");
        try {
          const { error } = await supabase
            .from("notes")
            .update({ title: noteTitle, content: noteContent })
            .eq("id", expandedNote.id);

          if (!error) {
            setAutoSaveStatus("saved");
            setExpandedNote({ ...expandedNote, title: noteTitle, content: noteContent });
            await fetchNotes();
          }
        } catch (error) {
          console.error("Auto-save error:", error);
        }
      }, 2000);
    }

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [noteTitle, noteContent, expandedNote, isNoteExpandedOpen]);

  const fetchNotes = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setNotes(data);
    }
  };

  const fetchEvents = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("user_id", user.id)
      .order("event_date", { ascending: true });

    if (!error && data) {
      setEvents(data);
    }
  };

  // Profile photo handling
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadAvatar = async (): Promise<string | null> => {
    if (!avatarFile || !user) return profile?.avatar_url || null;

    const fileExt = avatarFile.name.split(".").pop();
    const fileName = `${user.id}-${Date.now()}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, avatarFile, { upsert: true });

    if (uploadError) {
      console.error("Avatar upload error:", uploadError);
      return null;
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
    return data.publicUrl;
  };

  // Save profile (username, avatar, and language independently)
  const handleSaveProfile = async () => {
    if (!user || !profile) return;

    setIsLoading(true);
    try {
      const updates: { username?: string; avatar_url?: string | null; preferred_language?: string } = {};

      // Only check username if it changed
      if (newUsername.toLowerCase() !== profile.username.toLowerCase()) {
        const { data: exists } = await supabase.rpc("check_username_exists", {
          check_username: newUsername.toLowerCase(),
        });

        if (exists) {
          toast.error("Bu kullanıcı adı zaten alınmış");
          setIsLoading(false);
          return;
        }
        updates.username = newUsername.toLowerCase();
      }

      // Upload avatar if changed
      if (avatarFile) {
        const newUrl = await uploadAvatar();
        if (newUrl) {
          updates.avatar_url = newUrl;
        }
      }

      // Update language if changed
      if (selectedLanguage !== currentLanguage) {
        updates.preferred_language = selectedLanguage;
      }

      if (Object.keys(updates).length === 0) {
        toast.info("Değişiklik yapılmadı");
        setIsLoading(false);
        return;
      }

      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("user_id", user.id);

      if (error) {
        console.error("Profile update error:", error);
        toast.error("Profil güncellenemedi");
        return;
      }

      // If language was updated, also update i18n
      if (updates.preferred_language) {
        await changeLanguage(updates.preferred_language);
      }

      toast.success("Profil güncellendi!");
      await refreshProfile();
      setIsProfileModalOpen(false);
      setAvatarFile(null);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  // Change password
  const handleChangePassword = async () => {
    if (newPassword.length < 6) {
      toast.error("Şifre en az 6 karakter olmalıdır");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Şifreler eşleşmiyor");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        toast.error("Şifre değiştirilemedi");
        return;
      }

      toast.success("Şifre değiştirildi!");
      setIsPasswordModalOpen(false);
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      toast.error("Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  // Note operations
  const handleSaveNote = async () => {
    if (!user || !noteTitle.trim()) {
      toast.error("Başlık gereklidir");
      return;
    }

    setIsLoading(true);
    try {
      if (editingNote) {
        const { error } = await supabase
          .from("notes")
          .update({ title: noteTitle, content: noteContent })
          .eq("id", editingNote.id);

        if (error) throw error;
        toast.success("Not güncellendi");
      } else {
        const { error } = await supabase.from("notes").insert({
          user_id: user.id,
          title: noteTitle,
          content: noteContent,
        });

        if (error) throw error;
        toast.success("Not oluşturuldu");
      }

      await fetchNotes();
      setIsNoteModalOpen(false);
      setEditingNote(null);
      setNoteTitle("");
      setNoteContent("");
    } catch (error) {
      toast.error("Not kaydedilemedi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      const { error } = await supabase.from("notes").delete().eq("id", noteId);
      if (error) throw error;
      toast.success("Not silindi");
      await fetchNotes();
    } catch (error) {
      toast.error("Not silinemedi");
    }
  };

  // Open note in expanded view
  const handleExpandNote = (note: Note) => {
    setExpandedNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content || "");
    setAutoSaveStatus("saved");
    setIsNoteExpandedOpen(true);
  };

  // Apply text formatting
  const applyFormat = (format: string) => {
    const textarea = document.getElementById("note-content-textarea") as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = noteContent.substring(start, end);

    let formattedText = "";
    switch (format) {
      case "bold":
        formattedText = `**${selectedText}**`;
        break;
      case "italic":
        formattedText = `*${selectedText}*`;
        break;
      case "list":
        formattedText = `\n- ${selectedText}`;
        break;
      case "checkbox":
        formattedText = `\n- [ ] ${selectedText}`;
        break;
      default:
        formattedText = selectedText;
    }

    const newContent = noteContent.substring(0, start) + formattedText + noteContent.substring(end);
    setNoteContent(newContent);
  };

  // Event operations
  const handleSaveEvent = async () => {
    if (!user || !eventTitle.trim() || !eventTime.trim()) {
      toast.error("Başlık ve saat gereklidir");
      return;
    }

    setIsLoading(true);
    try {
      const eventDate = selectedDate.toISOString().split("T")[0];

      if (editingEvent) {
        const { error } = await supabase
          .from("events")
          .update({
            title: eventTitle,
            event_time: eventTime,
            event_date: eventDate,
          })
          .eq("id", editingEvent.id);

        if (error) throw error;
        toast.success("Etkinlik güncellendi");
      } else {
        const { error } = await supabase.from("events").insert({
          user_id: user.id,
          title: eventTitle,
          event_time: eventTime,
          event_date: eventDate,
        });

        if (error) throw error;
        toast.success("Etkinlik oluşturuldu");
      }

      await fetchEvents();
      setIsEventModalOpen(false);
      setEditingEvent(null);
      setEventTitle("");
      setEventTime("");
    } catch (error) {
      toast.error("Etkinlik kaydedilemedi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    try {
      const { error } = await supabase.from("events").delete().eq("id", eventId);
      if (error) throw error;
      toast.success("Etkinlik silindi");
      await fetchEvents();
    } catch (error) {
      toast.error("Etkinlik silinemedi");
    }
  };

  const handleLogout = async () => {
    await signOut();
    toast.success("Çıkış yapıldı");
    navigate("/auth");
    onClose?.();
  };

  // Filter events for selected date
  const selectedDateEvents = events.filter(
    (e) => e.event_date === selectedDate.toISOString().split("T")[0]
  );

  // Filter notes by search
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(noteSearchQuery.toLowerCase()) ||
      (note.content && note.content.toLowerCase().includes(noteSearchQuery.toLowerCase()))
  );

  if (!user) {
    return (
      <div className="p-4 flex flex-col items-center justify-center h-full">
        <p className="text-muted-foreground text-sm mb-4">Giriş yapın</p>
        <Button onClick={() => navigate("/auth")}>Giriş Yap</Button>
      </div>
    );
  }

  return (
    <>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Profile Section */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
            <div className="w-12 h-12 rounded-full bg-muted overflow-hidden flex-shrink-0">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-6 h-6 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">
                {profile?.username || "Kullanıcı"}
              </p>
              <p className="text-xs text-muted-foreground">@{profile?.username}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsProfileModalOpen(true)}>
                  <Camera className="mr-2 h-4 w-4" />
                  Profili Düzenle
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsPasswordModalOpen(true)}>
                  <Lock className="mr-2 h-4 w-4" />
                  Şifre Değiştir
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Çıkış Yap
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Notes Section */}
          <Collapsible open={notesOpen} onOpenChange={setNotesOpen}>
            <div className="flex items-center justify-between">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 p-0 h-auto hover:bg-transparent">
                  {notesOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  <FileText className="h-4 w-4" />
                  <span className="font-medium">Notlar</span>
                </Button>
              </CollapsibleTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => {
                  setEditingNote(null);
                  setNoteTitle("");
                  setNoteContent("");
                  setIsNoteModalOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <CollapsibleContent className="mt-2 space-y-2">
              {/* Note Search */}
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                <Input
                  value={noteSearchQuery}
                  onChange={(e) => setNoteSearchQuery(e.target.value)}
                  placeholder="Not ara..."
                  className="h-7 text-xs pl-7 bg-muted/50 border-0"
                />
              </div>
              {filteredNotes.length === 0 ? (
                <p className="text-xs text-muted-foreground px-2 py-1">
                  {noteSearchQuery ? "Sonuç bulunamadı" : "Henüz not yok"}
                </p>
              ) : (
                filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 group cursor-pointer"
                    onClick={() => handleExpandNote(note)}
                  >
                    <div className="flex-1 min-w-0">
                      <span className="text-sm truncate block">{note.title}</span>
                      {note.content && (
                        <span className="text-xs text-muted-foreground truncate block">
                          {note.content.substring(0, 40)}...
                        </span>
                      )}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingNote(note);
                          setNoteTitle(note.title);
                          setNoteContent(note.content || "");
                          setIsNoteModalOpen(true);
                        }}
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNote(note.id);
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Calendar Section */}
          <Collapsible open={calendarOpen} onOpenChange={setCalendarOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 p-0 h-auto hover:bg-transparent w-full justify-start">
                {calendarOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                <Calendar className="h-4 w-4" />
                <span className="font-medium">Takvim</span>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2">
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border w-full"
              />
            </CollapsibleContent>
          </Collapsible>

          {/* Events Section */}
          <Collapsible open={eventsOpen} onOpenChange={setEventsOpen}>
            <div className="flex items-center justify-between">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 p-0 h-auto hover:bg-transparent">
                  {eventsOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">Etkinlikler</span>
                </Button>
              </CollapsibleTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => {
                  setEditingEvent(null);
                  setEventTitle("");
                  setEventTime("");
                  setIsEventModalOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <CollapsibleContent className="mt-2 space-y-1">
              <p className="text-xs text-muted-foreground px-2">
                {selectedDate.toLocaleDateString("tr-TR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              {selectedDateEvents.length === 0 ? (
                <p className="text-xs text-muted-foreground px-2 py-1">Bu tarihte etkinlik yok</p>
              ) : (
                selectedDateEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 group transition-all ${
                      highlightedEventId === event.id 
                        ? "bg-primary/20 ring-2 ring-primary animate-pulse" 
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground flex-shrink-0">{event.event_time}</span>
                      <span className="text-sm truncate">{event.title}</span>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => {
                          setEditingEvent(event);
                          setEventTitle(event.title);
                          setEventTime(event.event_time);
                          if (event.event_date) {
                            setSelectedDate(new Date(event.event_date));
                          }
                          setIsEventModalOpen(true);
                        }}
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={() => handleDeleteEvent(event.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Saved Articles Section */}
          <Collapsible open={savedOpen} onOpenChange={setSavedOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 p-0 h-auto hover:bg-transparent w-full justify-start">
                {savedOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                <Bookmark className="h-4 w-4" />
                <span className="font-medium">Kaydedilenler</span>
                {savedArticles.length > 0 && (
                  <span className="text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full ml-auto">
                    {savedArticles.length}
                  </span>
                )}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 space-y-1">
              {savedArticles.length === 0 ? (
                <p className="text-xs text-muted-foreground px-2 py-1">Kaydedilen makale yok</p>
              ) : (
                savedArticles.map((article) => (
                  <div
                    key={article.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 group cursor-pointer break-all"
                    onClick={() => {
                      // Navigate to article detail page with article data
                      navigate(`/article/${article.article_id}`, {
                        state: {
                          article: {
                            id: article.article_id,
                            title: article.article_title,
                            source: article.article_source,
                            image: article.article_image,
                            link: article.article_url,
                          }
                        }
                      });
                      onClose?.();
                    }}
                  >
                    <div className="flex-1 min-w-0 break-words">
                      <p className="text-sm break-words" style={{ wordBreak: 'break-all', overflowWrap: 'anywhere' }}>{article.article_title}</p>
                      <p className="text-xs text-muted-foreground">{article.article_source}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        unsaveArticle(article.article_id);
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))
              )}
            </CollapsibleContent>
          </Collapsible>
        </div>
      </ScrollArea>

      {/* Profile Edit Modal */}
      <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">Profili Düzenle</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex justify-center">
              <div
                className="relative cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-24 h-24 rounded-full bg-muted overflow-hidden">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full flex items-center gap-1">
                  <Camera className="w-3 h-3" />
                  Değiştir
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>
            </div>
            
            <div className="space-y-3 mt-8">
              <div 
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50 cursor-pointer hover:bg-muted transition-colors"
                onClick={() => {
                  const input = document.getElementById("username-input");
                  input?.focus();
                }}
              >
                <span className="text-sm font-medium">Ad</span>
                <div className="flex items-center gap-2">
                  <Input
                    id="username-input"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="h-auto p-0 border-0 bg-transparent text-right text-sm text-muted-foreground focus-visible:ring-0 w-32"
                    placeholder="Ad Ayarla"
                  />
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Dil</span>
                </div>
                <Select
                  value={selectedLanguage}
                  onValueChange={setSelectedLanguage}
                >
                  <SelectTrigger className="w-40 h-8 border-0 bg-transparent">
                    <SelectValue>
                      {languages.find(l => l.code === selectedLanguage)?.flag} {languages.find(l => l.code === selectedLanguage)?.nativeName}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.nativeName}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div 
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50 cursor-pointer hover:bg-muted transition-colors"
                onClick={() => {
                  setIsProfileModalOpen(false);
                  setIsPasswordModalOpen(true);
                }}
              >
                <span className="text-sm font-medium">Şifre</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Şifreyi Değiştir</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setIsProfileModalOpen(false)}>
                İptal
              </Button>
              <Button className="flex-1" onClick={handleSaveProfile} disabled={isLoading}>
                {isLoading ? "Kaydediliyor..." : "Kaydet"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Password Modal */}
      <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Şifre Değiştir</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Yeni Şifre</label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Yeni şifre"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Şifre Tekrar</label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Şifre tekrar"
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setIsPasswordModalOpen(false)}>
                İptal
              </Button>
              <Button className="flex-1" onClick={handleChangePassword} disabled={isLoading}>
                {isLoading ? "Kaydediliyor..." : "Değiştir"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Note Modal */}
      <Dialog open={isNoteModalOpen} onOpenChange={setIsNoteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingNote ? "Notu Düzenle" : "Yeni Not"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Başlık</label>
              <Input
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="Not başlığı"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">İçerik</label>
              <Textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Not içeriği"
                rows={4}
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setIsNoteModalOpen(false)}>
                İptal
              </Button>
              <Button className="flex-1" onClick={handleSaveNote} disabled={isLoading}>
                {isLoading ? "Kaydediliyor..." : "Kaydet"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Expanded Note Modal */}
      <Dialog open={isNoteExpandedOpen} onOpenChange={setIsNoteExpandedOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <Input
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="text-lg font-semibold border-0 p-0 focus-visible:ring-0 bg-transparent"
                placeholder="Not başlığı"
              />
              <span className={`text-xs px-2 py-1 rounded-full ${
                autoSaveStatus === "saved" 
                  ? "bg-green-500/20 text-green-600" 
                  : autoSaveStatus === "saving" 
                    ? "bg-yellow-500/20 text-yellow-600"
                    : "bg-muted text-muted-foreground"
              }`}>
                {autoSaveStatus === "saved" ? "Kaydedildi" : autoSaveStatus === "saving" ? "Kaydediliyor..." : "Kaydedilmedi"}
              </span>
            </div>
          </DialogHeader>
          
          {/* Formatting Toolbar */}
          <div className="flex items-center gap-1 py-2 border-b border-border">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => applyFormat("bold")}>
              <Bold className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => applyFormat("italic")}>
              <Italic className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => applyFormat("list")}>
              <List className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => applyFormat("checkbox")}>
              <CheckSquare className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 flex gap-4 overflow-hidden min-h-[300px]">
            {/* Editor */}
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-2">Düzenle</p>
              <Textarea
                id="note-content-textarea"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Notunuzu buraya yazın..."
                className="h-full min-h-[280px] resize-none border focus-visible:ring-1"
              />
            </div>
            
            {/* Preview */}
            <div className="flex-1 border rounded-md p-3 overflow-auto">
              <p className="text-xs text-muted-foreground mb-2">Önizleme</p>
              <RichTextRenderer content={noteContent} className="text-sm" />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Event Modal */}
      <Dialog open={isEventModalOpen} onOpenChange={setIsEventModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingEvent ? "Etkinliği Düzenle" : "Yeni Etkinlik"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Başlık</label>
              <Input
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                placeholder="Etkinlik başlığı"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Saat</label>
              <Input
                type="time"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Tarih</label>
              <p className="text-sm text-muted-foreground">
                {selectedDate.toLocaleDateString("tr-TR")}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setIsEventModalOpen(false)}>
                İptal
              </Button>
              <Button className="flex-1" onClick={handleSaveEvent} disabled={isLoading}>
                {isLoading ? "Kaydediliyor..." : "Kaydet"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export const AppSidebar = () => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedEventId, setHighlightedEventId] = useState<string | null>(null);

  if (isMobile) {
    return (
      <>
        {/* Mobile Menu Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed top-3 left-3 z-50 h-10 w-10 rounded-full bg-card shadow-md border border-border"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0 flex flex-col">
            <SidebarContent 
              onClose={() => setIsOpen(false)} 
              highlightedEventId={highlightedEventId}
              setHighlightedEventId={setHighlightedEventId}
            />
          </SheetContent>
        </Sheet>
      </>
    );
  }

  return (
    <aside className="w-72 h-screen bg-card border-r border-border flex flex-col sticky top-0">
      <SidebarContent 
        highlightedEventId={highlightedEventId}
        setHighlightedEventId={setHighlightedEventId}
      />
    </aside>
  );
};
