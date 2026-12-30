import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff, Camera } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const AuthPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generate internal email from username (not shown to user)
  const generateInternalEmail = (username: string) => {
    return `${username.toLowerCase().trim()}@flux.internal`;
  };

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

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast.error(t('auth.usernamePasswordRequired', 'Kullanıcı adı ve şifre gereklidir'));
      return;
    }

    setIsLoading(true);
    try {
      const internalEmail = generateInternalEmail(username);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: internalEmail,
        password,
      });

      if (error || !data.session) {
        console.error('Login error:', error);
        const errorMessage = error?.message?.toLowerCase() ?? '';
        const isServiceUnavailable =
          (error?.status ?? 0) >= 500 ||
          errorMessage.includes('fetch') ||
          errorMessage.includes('network');

        if (isServiceUnavailable) {
          toast.error(t('auth.serviceUnavailable', 'Giriş servisine şu anda ulaşılamıyor. Lütfen kısa süre sonra tekrar deneyin.'));
        } else if (errorMessage.includes('email not confirmed')) {
          toast.error(t('auth.accountNotConfirmed', 'Hesabınız henüz etkinleştirilmemiş. Lütfen yöneticinizle iletişime geçin.'));
        } else {
          toast.error(t('auth.loginFailed', 'Giriş başarısız. Kullanıcı adınızı ve şifrenizi kontrol edin.'));
        }
        return;
      }

      toast.success(t('auth.loginSuccess', 'Giriş başarılı!'));
      navigate("/", { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      toast.error(t('auth.errorOccurred', 'Bir hata oluştu'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
    const cleanUsername = username.trim().toLowerCase();

    if (!cleanUsername || !password.trim()) {
      toast.error(t('auth.allFieldsRequired', 'Tüm alanları doldurun'));
      return;
    }

    if (password.length < 6) {
      toast.error(t('auth.passwordMinLength', 'Şifre en az 6 karakter olmalıdır'));
      return;
    }

    if (cleanUsername.length < 3) {
      toast.error(t('auth.usernameMinLength', 'Kullanıcı adı en az 3 karakter olmalıdır'));
      return;
    }

    if (!/^[a-z0-9_]+$/.test(cleanUsername)) {
      toast.error(t('auth.usernameInvalid', 'Kullanıcı adı sadece harf, rakam ve alt çizgi içerebilir'));
      return;
    }

    setIsLoading(true);
    try {
      const { data: usernameExists } = await supabase
        .rpc('check_username_exists', { check_username: cleanUsername });

      if (usernameExists) {
        toast.error(t('auth.usernameTaken', 'Bu kullanıcı adı zaten alınmış'));
        return;
      }

      const internalEmail = generateInternalEmail(cleanUsername);

      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email: internalEmail,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { username: cleanUsername },
        },
      });

      if (signUpError || !authData.user) {
        console.error('Signup error:', signUpError);
        if (signUpError?.message?.toLowerCase().includes('already registered')) {
          toast.error(t('auth.usernameTaken', 'Bu kullanıcı adı zaten alınmış'));
        } else {
          toast.error(signUpError?.message || t('auth.signupFailed', 'Kayıt başarısız. Lütfen tekrar deneyin.'));
        }
        return;
      }

      if (!authData.session) {
        // Fallback: oturum dönmediyse hemen giriş yap
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: internalEmail,
          password,
        });
        if (signInError) {
          console.error('Post-signup login error:', signInError);
          toast.error(t('auth.signupFailed', 'Kayıt başarısız. Lütfen tekrar deneyin.'));
          return;
        }
      }

      let avatarUrl: string | null = null;
      if (avatarFile) {
        avatarUrl = await uploadAvatar(authData.user.id);
      }

      const { error: profileError } = await supabase
        .from('profiles')
        .upsert(
          {
            user_id: authData.user.id,
            username: cleanUsername,
            avatar_url: avatarUrl,
            preferred_language: 'tr',
          },
          { onConflict: 'user_id' }
        );

      if (profileError) {
        console.error('Profile creation error:', profileError);
        toast.error(t('auth.profileCreateFailed', 'Profil oluşturulamadı'));
        return;
      }

      toast.success(t('auth.signupSuccess', 'Hesap oluşturuldu!'));
      navigate("/", { replace: true });
    } catch (error) {
      console.error('Signup error:', error);
      toast.error(t('auth.errorOccurred', 'Bir hata oluştu'));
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
            {t('auth.login', 'Giriş Yap')}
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
            {t('auth.signup', 'Kayıt Ol')}
          </button>
        </div>

        {/* Form Title */}
        <h2 className="text-xl font-semibold text-foreground mb-4">
          {activeTab === "login" ? t('auth.login', 'Giriş Yap') : t('auth.signup', 'Kayıt Ol')}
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
              placeholder={t('auth.username', 'Kullanıcı Adı')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="pl-12 h-12 rounded-xl bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
              autoCapitalize="none"
              autoCorrect="off"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder={t('auth.password', 'Şifre')}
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

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : activeTab === "login" ? (
              t('auth.login', 'Giriş Yap')
            ) : (
              t('auth.signup', 'Kayıt Ol')
            )}
          </Button>
        </form>

        {/* Signup footer */}
        {activeTab === "signup" && (
          <p className="text-center text-sm text-muted-foreground mt-5">
            {t('auth.alreadyHaveAccount', 'Zaten hesabınız var mı?')}{" "}
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className="text-primary font-medium hover:underline"
            >
              {t('auth.login', 'Giriş Yap')}
            </button>
          </p>
        )}

        {/* Login footer */}
        {activeTab === "login" && (
          <p className="text-center text-sm text-muted-foreground mt-5">
            {t('auth.dontHaveAccount', 'Hesabınız yok mu?')}{" "}
            <button
              type="button"
              onClick={() => setActiveTab("signup")}
              className="text-primary font-medium hover:underline"
            >
              {t('auth.signup', 'Kayıt Ol')}
            </button>
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
