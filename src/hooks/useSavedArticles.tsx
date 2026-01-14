import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { toast } from 'sonner';

interface SavedArticle {
  id: string;
  article_id: string;
  article_title: string;
  article_source: string | null;
  article_image: string | null;
  article_url: string | null;
  created_at: string;
}

export const useSavedArticles = () => {
  const { user } = useAuth();
  const [savedArticles, setSavedArticles] = useState<SavedArticle[]>([]);
  const [savedArticleIds, setSavedArticleIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);

  const fetchSavedArticles = useCallback(async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('saved_articles')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching saved articles:', error);
        return;
      }

      setSavedArticles(data || []);
      setSavedArticleIds(new Set((data || []).map(a => a.article_id)));
    } catch (error) {
      console.error('Error fetching saved articles:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSavedArticles();
  }, [fetchSavedArticles]);

  const saveArticle = async (article: {
    id: string;
    title: string;
    source: string;
    image?: string;
    url?: string;
  }) => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('saved_articles')
        .insert({
          user_id: user.id,
          article_id: article.id,
          article_title: article.title,
          article_source: article.source,
          article_image: article.image || null,
          article_url: article.url || null,
        });

      if (error) {
        console.error('Error saving article:', error);
        toast.error('Makale kaydedilemedi');
        return false;
      }

      // Update local state
      setSavedArticleIds(prev => new Set([...prev, article.id]));
      await fetchSavedArticles();
      toast.success('Makale kaydedildi');
      return true;
    } catch (error) {
      console.error('Error saving article:', error);
      toast.error('Bir hata oluştu');
      return false;
    }
  };

  const unsaveArticle = async (articleId: string) => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('saved_articles')
        .delete()
        .eq('user_id', user.id)
        .eq('article_id', articleId);

      if (error) {
        console.error('Error unsaving article:', error);
        toast.error('Makale kaldırılamadı');
        return false;
      }

      // Update local state
      setSavedArticleIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(articleId);
        return newSet;
      });
      setSavedArticles(prev => prev.filter(a => a.article_id !== articleId));
      toast.success('Makale kaldırıldı');
      return true;
    } catch (error) {
      console.error('Error unsaving article:', error);
      toast.error('Bir hata oluştu');
      return false;
    }
  };

  const toggleSaveArticle = async (article: {
    id: string;
    title: string;
    source: string;
    image?: string;
    url?: string;
  }) => {
    if (savedArticleIds.has(article.id)) {
      return unsaveArticle(article.id);
    } else {
      return saveArticle(article);
    }
  };

  const isArticleSaved = (articleId: string) => savedArticleIds.has(articleId);

  return {
    savedArticles,
    savedArticleIds,
    isLoading,
    saveArticle,
    unsaveArticle,
    toggleSaveArticle,
    isArticleSaved,
    refetch: fetchSavedArticles,
  };
};
