-- Create history table for storing encryption/decryption operations
CREATE TABLE IF NOT EXISTS public.history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('encrypt', 'decrypt')),
    input_text TEXT NOT NULL,
    output_text TEXT NOT NULL,
    caesar_shift INTEGER NOT NULL CHECK (caesar_shift >= 0 AND caesar_shift <= 25),
    vigenere_key TEXT NOT NULL,
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_history_user_id ON public.history(user_id);
CREATE INDEX IF NOT EXISTS idx_history_created_at ON public.history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_history_is_favorite ON public.history(is_favorite) WHERE is_favorite = TRUE;

-- Enable Row Level Security
ALTER TABLE public.history ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own history
CREATE POLICY "Users can view own history"
    ON public.history
    FOR SELECT
    USING (auth.uid() = user_id);

-- Policy: Users can insert their own history
CREATE POLICY "Users can insert own history"
    ON public.history
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own history (for favorites)
CREATE POLICY "Users can update own history"
    ON public.history
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own history
CREATE POLICY "Users can delete own history"
    ON public.history
    FOR DELETE
    USING (auth.uid() = user_id);
