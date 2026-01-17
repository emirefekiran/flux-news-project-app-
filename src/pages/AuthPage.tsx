import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff, Camera, Key, Copy, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { generateRecoveryKey, hashRecoveryKey, verifyRecoveryKey } from "@/utils/recoveryKey";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const AuthPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Recovery key states
  const [showRecoveryKeyModal, setShowRecoveryKeyModal] = useState(false);
  const [generatedRecoveryKey, setGeneratedRecoveryKey] = useState("");
  const [keyCopied, setKeyCopied] = useState(false);
  
  // Forgot password states
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [recoveryUsername, setRecoveryUsername] = useState("");
  const [recoveryKey, setRecoveryKey] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);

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

  const uploadAvatar = async (userId: string): Promise<string | null> => {
    if (!avatarFile) return null;
    
    const fileExt = avatarFile.name.split('.').pop();
    const fileName = `${userId}-${Date.now()}.${fileExt}`;
    const filePath = `${userId}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, avatarFile, { upsert: true });

    if (uploadError) {
      console.error('Avatar upload error:', uploadError);
      return null;
    }

    const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const copyRecoveryKey = async () => {
    try {
      await navigator.clipboard.writeText(generatedRecoveryKey);
      setKeyCopied(true);
      toast.success("Kurtarma anahtarı kopyalandı!");
      setTimeout(() => setKeyCopied(false), 2000);
    } catch (error) {
      toast.error("Kopyalama başarısız");
    }
  };

  const handleRecoveryKeyConfirmed = () => {
    // Clear the flag and navigate
    sessionStorage.removeItem('showRecoveryKeyModal');
    setShowRecoveryKeyModal(false);
    navigate("/");
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast.error("Kullanıcı adı ve şifre gereklidir");
      return;
    }

    setIsLoading(true);
    try {
      // Get profile by username to find the email
      const { data: profiles, error: profileError } = await supabase
        .rpc('get_profile_by_username', { check_username: username.toLowerCase() });

      if (profileError || !profiles || profiles.length === 0) {
        toast.error("Kullanıcı bulunamadı");
        setIsLoading(false);
        return;
      }

      const profile = profiles[0];
      
      // Use the stored email from the profile
      if (!profile.email) {
        toast.error("Hesap verisi eksik. Lütfen yeniden kayıt olun.");
        setIsLoading(false);
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: profile.email,
        password: password
      });

      if (error) {
        toast.error("Giriş başarısız. Şifrenizi kontrol edin.");
        return;
      }

      toast.success("Giriş başarılı!");
      navigate("/");
    } catch (error) {
      console.error('Login error:', error);
      toast.error("Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!username.trim() || !password.trim()) {
      toast.error("Kullanıcı adı ve şifre gereklidir");
      return;
    }

    if (password.length < 6) {
      toast.error("Şifre en az 6 karakter olmalıdır");
      return;
    }

    setIsLoading(true);
    try {
      // Check if username already exists
      const { data: exists } = await supabase
        .rpc('check_username_exists', { check_username: username.toLowerCase() });

      if (exists) {
        toast.error("Bu kullanıcı adı zaten alınmış");
        setIsLoading(false);
        return;
      }

      // Generate recovery key
      const recoveryKeyPlain = generateRecoveryKey();
      const recoveryKeyHashed = await hashRecoveryKey(recoveryKeyPlain);

      // Create a consistent fake email using username + timestamp
      const fakeEmail = `${username.toLowerCase().replace(/[^a-z0-9]/g, '')}${Date.now()}@flux.local`;

      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email: fakeEmail,
        password: password,
        options: {
          emailRedirectTo: window.location.origin
        }
      });

      if (signUpError || !authData.user) {
        toast.error("Kayıt başarısız. Lütfen tekrar deneyin.");
        console.error('Signup error:', signUpError);
        return;
      }

      // Upload avatar if provided
      let avatarUrl: string | null = null;
      if (avatarFile) {
        avatarUrl = await uploadAvatar(authData.user.id);
      }

      // Create profile with email and recovery key stored
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          user_id: authData.user.id,
          username: username.toLowerCase(),
          avatar_url: avatarUrl,
          email: fakeEmail,
          recovery_key_hash: recoveryKeyHashed,
          preferred_language: 'tr'
        });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        toast.error("Profil oluşturulamadı");
        return;
      }

      // Set flag to prevent redirect while showing recovery key
      sessionStorage.setItem('showRecoveryKeyModal', 'true');
      
      // Show recovery key modal
      setGeneratedRecoveryKey(recoveryKeyPlain);
      setShowRecoveryKeyModal(true);
      toast.success("Hesap oluşturuldu!");
    } catch (error) {
      console.error('Signup error:', error);
      toast.error("Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!recoveryUsername.trim() || !recoveryKey.trim() || !newPassword.trim()) {
      toast.error("Tüm alanları doldurun");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Yeni şifre en az 6 karakter olmalıdır");
      return;
    }

    setIsLoading(true);
    try {
      // Get profile by username
      const { data: profiles, error: profileError } = await supabase
        .rpc('get_profile_by_username', { check_username: recoveryUsername.toLowerCase() });

      if (profileError || !profiles || profiles.length === 0) {
        toast.error("Kullanıcı bulunamadı");
        setIsLoading(false);
        return;
      }

      const profile = profiles[0];

      // Get the recovery key hash from the profile
      const { data: fullProfile, error: fullProfileError } = await supabase
        .from('profiles')
        .select('recovery_key_hash, email')
        .eq('user_id', profile.user_id)
        .maybeSingle();

      if (fullProfileError || !fullProfile?.recovery_key_hash) {
        toast.error("Bu hesap için kurtarma anahtarı bulunamadı");
        setIsLoading(false);
        return;
      }

      // Verify recovery key
      const isValid = await verifyRecoveryKey(recoveryKey.toUpperCase(), fullProfile.recovery_key_hash);
      
      if (!isValid) {
        toast.error("Geçersiz kurtarma anahtarı");
        setIsLoading(false);
        return;
      }

      // Sign in with email to get a session, then update password
      // For Supabase, we need to use admin API or a different approach
      // Since we can't change password without a session, we'll use a workaround
      
      // First, try to sign in with the old password (won't work if user forgot it)
      // Instead, we'll use the service role key via an edge function
      // For now, let's provide feedback that this requires backend support
      
      // Alternative: Sign in first and then update
      if (!fullProfile.email) {
        toast.error("Hesap verisi eksik");
        setIsLoading(false);
        return;
      }

      // For this implementation, we'll show success and ask user to contact support
      // In a real app, this would call an edge function with proper authentication
      toast.error("Şifre sıfırlama için lütfen yönetici ile iletişime geçin");
      
    } catch (error) {
      console.error('Password reset error:', error);
      toast.error("Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "login") {
      handleLogin();
    } else {
      handleSignup();
    }
  };

  // Forgot password view
  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-8">
          Flux
        </h1>

        <div className="w-full max-w-sm bg-card rounded-3xl p-6 shadow-lg border border-border">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Şifremi Unuttum
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Kayıt olurken verilen kurtarma anahtarınızı girin.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); handleForgotPassword(); }} className="space-y-4">
            {/* Username */}
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Kullanıcı Adı"
                value={recoveryUsername}
                onChange={(e) => setRecoveryUsername(e.target.value)}
                className="pl-12 h-12 rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
              />
            </div>

            {/* Recovery Key */}
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="FLUX-XXXX-XXXX-XXXX"
                value={recoveryKey}
                onChange={(e) => setRecoveryKey(e.target.value.toUpperCase())}
                className="pl-12 h-12 rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary font-mono"
              />
            </div>

            {/* New Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type={showNewPassword ? "text" : "password"}
                placeholder="Yeni Şifre"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="pl-12 pr-12 h-12 rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                "Şifreyi Sıfırla"
              )}
            </Button>
          </form>

          <button
            type="button"
            onClick={() => setShowForgotPassword(false)}
            className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Geri dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-8">
        Flux
      </h1>

      {/* Auth Card */}
      <div className="w-full max-w-sm bg-card rounded-3xl p-6 shadow-lg border border-border">
        {/* Tab Switcher */}
        <div className="flex bg-muted rounded-full p-1 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-2.5 px-4 rounded-full text-sm font-medium transition-all duration-200 ${
              activeTab === "login"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Giriş Yap
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("signup")}
            className={`flex-1 py-2.5 px-4 rounded-full text-sm font-medium transition-all duration-200 ${
              activeTab === "signup"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Kayıt Ol
          </button>
        </div>

        {/* Form Title */}
        <h2 className="text-xl font-semibold text-foreground mb-4">
          {activeTab === "login" ? "Giriş Yap" : "Kayıt Ol"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Upload - Only for Signup */}
          {activeTab === "signup" && (
            <div className="flex justify-center mb-4">
              <div 
                className="relative cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden border-2 border-border">
                  {avatarPreview ? (
                    <img 
                      src={avatarPreview} 
                      alt="Avatar" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-10 h-10 text-muted-foreground" />
                  )}
                </div>
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-muted rounded-full flex items-center justify-center border-2 border-card shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Camera className="w-3.5 h-3.5" />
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
          )}

          {/* Username Input */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Kullanıcı Adı"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="pl-12 h-12 rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Şifre"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-12 pr-12 h-12 rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Forgot Password Link - Only for Login */}
          {activeTab === "login" && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-sm text-primary hover:underline"
              >
                Şifremi unuttum
              </button>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : activeTab === "login" ? (
              "Giriş Yap"
            ) : (
              "Kayıt Ol"
            )}
          </Button>
        </form>

        {/* Signup footer */}
        {activeTab === "signup" && (
          <p className="text-center text-sm text-muted-foreground mt-5">
            Zaten hesabınız var mı?{" "}
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className="text-primary font-medium hover:underline"
            >
              Giriş Yap
            </button>
          </p>
        )}
      </div>

      {/* Recovery Key Modal */}
      <Dialog open={showRecoveryKeyModal} onOpenChange={() => {}}>
        <DialogContent className="max-w-sm" onPointerDownOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle className="text-center flex items-center justify-center gap-2">
              <Key className="w-5 h-5 text-primary" />
              Kurtarma Anahtarı
            </DialogTitle>
            <DialogDescription className="text-center">
              Bu anahtarı güvenli bir yere kaydedin. Şifrenizi unutursanız hesabınızı kurtarmak için bu anahtara ihtiyacınız olacak.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <div className="bg-muted rounded-xl p-4 text-center">
              <code className="text-lg font-mono font-bold text-foreground tracking-wider">
                {generatedRecoveryKey}
              </code>
            </div>
            
            <Button
              variant="outline"
              className="w-full mt-4"
              onClick={copyRecoveryKey}
            >
              {keyCopied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Kopyalandı!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Kopyala
                </>
              )}
            </Button>

            <div className="mt-4 p-3 bg-destructive/10 rounded-xl">
              <p className="text-xs text-destructive text-center font-medium">
                ⚠️ Bu anahtar sadece bir kez gösterilir. Kaybederseniz hesabınızı kurtaramazsınız!
              </p>
            </div>
          </div>

          <Button
            className="w-full"
            onClick={handleRecoveryKeyConfirmed}
          >
            Anahtarımı Kaydettim
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AuthPage;