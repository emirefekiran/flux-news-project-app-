-- Create saved_articles table for bookmarks
CREATE TABLE public.saved_articles (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL,
    article_id TEXT NOT NULL,
    article_title TEXT NOT NULL,
    article_source TEXT,
    article_image TEXT,
    article_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(user_id, article_id)
);

-- Enable RLS on saved_articles
ALTER TABLE public.saved_articles ENABLE ROW LEVEL SECURITY;

-- RLS policies for saved_articles
CREATE POLICY "Users can view their own saved articles"
ON public.saved_articles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can save articles"
ON public.saved_articles FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave articles"
ON public.saved_articles FOR DELETE
USING (auth.uid() = user_id);