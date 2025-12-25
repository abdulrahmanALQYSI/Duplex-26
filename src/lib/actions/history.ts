'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { CreateHistoryInput, HistoryRecord } from '@/types/database'

export async function saveToHistory(input: CreateHistoryInput): Promise<{ data?: HistoryRecord; error?: string }> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { data, error } = await supabase
    .from('history')
    .insert({
      user_id: user.id,
      type: input.type,
      input_text: input.input_text,
      output_text: input.output_text,
      caesar_shift: input.caesar_shift,
      vigenere_key: input.vigenere_key,
      is_favorite: false,
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/history')
  revalidatePath('/favorites')
  return { data }
}

export async function getHistory(): Promise<{ data?: HistoryRecord[]; error?: string }> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { data, error } = await supabase
    .from('history')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return { error: error.message }
  }

  return { data }
}

export async function getFavorites(): Promise<{ data?: HistoryRecord[]; error?: string }> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { data, error } = await supabase
    .from('history')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_favorite', true)
    .order('created_at', { ascending: false })

  if (error) {
    return { error: error.message }
  }

  return { data }
}

export async function toggleFavorite(id: string): Promise<{ success?: boolean; error?: string }> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  // First get current state
  const { data: current, error: fetchError } = await supabase
    .from('history')
    .select('is_favorite')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (fetchError) {
    return { error: fetchError.message }
  }

  // Toggle the favorite status
  const { error } = await supabase
    .from('history')
    .update({ is_favorite: !current.is_favorite })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/history')
  revalidatePath('/favorites')
  return { success: true }
}

export async function deleteHistoryItem(id: string): Promise<{ success?: boolean; error?: string }> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated' }
  }

  const { error } = await supabase
    .from('history')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/history')
  revalidatePath('/favorites')
  return { success: true }
}
