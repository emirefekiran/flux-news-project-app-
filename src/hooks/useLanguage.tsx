import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
];

// Detect browser language
const detectBrowserLanguage = (): string => {
  const browserLang = navigator.language.split('-')[0];
  const supported = SUPPORTED_LANGUAGES.find(l => l.code === browserLang);
  return supported ? browserLang : 'en'; // Default to English if not supported
};

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const { user, profile } = useAuth();
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => detectBrowserLanguage());
  const [isLoading, setIsLoading] = useState(false);

  // Load saved language from profile on mount, or auto-detect for first-time users
  useEffect(() => {
    const loadOrDetectLanguage = async () => {
      if (user) {
        const { data } = await supabase
          .from('profiles')
          .select('preferred_language')
          .eq('user_id', user.id)
          .maybeSingle();
        
        if (data?.preferred_language) {
          // User has saved preference
          setCurrentLanguage(data.preferred_language);
          i18n.changeLanguage(data.preferred_language);
        } else {
          // First-time user - auto-detect and save
          const detectedLang = detectBrowserLanguage();
          setCurrentLanguage(detectedLang);
          i18n.changeLanguage(detectedLang);
          
          // Save detected language to profile
          await supabase
            .from('profiles')
            .update({ preferred_language: detectedLang })
            .eq('user_id', user.id);
        }
      } else {
        // Not logged in - use browser detection
        const detectedLang = detectBrowserLanguage();
        setCurrentLanguage(detectedLang);
        i18n.changeLanguage(detectedLang);
      }
    };
    
    loadOrDetectLanguage();
  }, [user, i18n]);

  const changeLanguage = useCallback(async (langCode: string) => {
    setIsLoading(true);
    try {
      // Update i18n
      await i18n.changeLanguage(langCode);
      setCurrentLanguage(langCode);
      
      // Save to profile if logged in
      if (user) {
        await supabase
          .from('profiles')
          .update({ preferred_language: langCode })
          .eq('user_id', user.id);
      }
    } catch (error) {
      console.error('Error changing language:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user, i18n]);

  const getLanguageByCode = (code: string): Language | undefined => {
    return SUPPORTED_LANGUAGES.find(lang => lang.code === code);
  };

  return {
    currentLanguage,
    changeLanguage,
    isLoading,
    getLanguageByCode,
    languages: SUPPORTED_LANGUAGES,
  };
};