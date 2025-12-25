'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toggleFavorite, deleteHistoryItem } from '@/lib/actions/history'
import { Lock, Unlock, Star, Trash2, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { HistoryRecord } from '@/types/database'

interface HistoryListProps {
  items: HistoryRecord[]
  showFavoritesOnly?: boolean
}

export function HistoryList({ items, showFavoritesOnly = false }: HistoryListProps) {
  if (items.length === 0) {
    return (
      <Card className="bg-slate-900/80 border-purple-500/20 backdrop-blur-xl">
        <CardContent className="py-12 text-center">
          <div className="text-slate-500">
            {showFavoritesOnly ? (
              <>
                <Star className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No favorites yet</p>
                <p className="text-sm mt-1">Star items from your history to save them here</p>
              </>
            ) : (
              <>
                <Lock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No history yet</p>
                <p className="text-sm mt-1">Start encrypting or decrypting messages</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <HistoryItem key={item.id} item={item} />
      ))}
    </div>
  )
}

function HistoryItem({ item }: { item: HistoryRecord }) {
  const [expanded, setExpanded] = useState(false)
  const [copying, setCopying] = useState<'input' | 'output' | null>(null)
  const [loading, setLoading] = useState(false)
  const [isFavorite, setIsFavorite] = useState(item.is_favorite)

  const isEncrypt = item.type === 'encrypt'
  const Icon = isEncrypt ? Lock : Unlock

  async function handleToggleFavorite() {
    setLoading(true)
    const result = await toggleFavorite(item.id)
    if (result.success) {
      setIsFavorite(!isFavorite)
    }
    setLoading(false)
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this item?')) return
    setLoading(true)
    await deleteHistoryItem(item.id)
    setLoading(false)
  }

  async function copyText(text: string, type: 'input' | 'output') {
    try {
      await navigator.clipboard.writeText(text)
      setCopying(type)
      setTimeout(() => setCopying(null), 2000)
    } catch {
      console.error('Failed to copy')
    }
  }

  const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <Card className="bg-slate-900/80 border-purple-500/20 backdrop-blur-xl overflow-hidden">
      <CardContent className="p-0">
        {/* Header */}
        <div
          className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-800/50 transition-colors"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-center gap-3">
            <div className={cn(
              'p-2 rounded-lg',
              isEncrypt ? 'bg-purple-500/20' : 'bg-pink-500/20'
            )}>
              <Icon className={cn(
                'w-4 h-4',
                isEncrypt ? 'text-purple-400' : 'text-pink-400'
              )} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-white font-medium">
                  {isEncrypt ? 'Encryption' : 'Decryption'}
                </span>
                {isFavorite && (
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                )}
              </div>
              <p className="text-sm text-slate-400">{formattedDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-purple-500/50 text-purple-400">
              +{item.caesar_shift}
            </Badge>
            <Badge variant="outline" className="border-pink-500/50 text-pink-400">
              {item.vigenere_key.toUpperCase()}
            </Badge>
            {expanded ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </div>
        </div>

        {/* Expanded Content */}
        {expanded && (
          <div className="border-t border-purple-500/20 p-4 space-y-4">
            {/* Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">
                  {isEncrypt ? 'Plaintext' : 'Ciphertext'}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copyText(item.input_text, 'input')}
                  className="h-7 text-slate-400 hover:text-white"
                >
                  {copying === 'input' ? (
                    <Check className="w-3 h-3 text-green-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </Button>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/50 text-white font-mono text-sm break-all">
                {item.input_text}
              </div>
            </div>

            {/* Output */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">
                  {isEncrypt ? 'Ciphertext' : 'Plaintext'}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copyText(item.output_text, 'output')}
                  className="h-7 text-slate-400 hover:text-white"
                >
                  {copying === 'output' ? (
                    <Check className="w-3 h-3 text-green-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </Button>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/50 text-white font-mono text-sm break-all">
                {item.output_text}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={handleToggleFavorite}
                disabled={loading}
                className={cn(
                  'text-slate-400 hover:text-yellow-400',
                  isFavorite && 'text-yellow-400'
                )}
              >
                <Star className={cn('w-4 h-4 mr-1', isFavorite && 'fill-yellow-400')} />
                {isFavorite ? 'Unfavorite' : 'Favorite'}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleDelete}
                disabled={loading}
                className="text-slate-400 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
