'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { encrypt, decrypt, validateParams } from '@/lib/cipher/duplex26'
import { saveToHistory } from '@/lib/actions/history'
import { Lock, Unlock, Copy, Check, Loader2, ArrowRight, UserPlus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CipherFormProps {
  mode: 'encrypt' | 'decrypt'
  isAuthenticated?: boolean
}

export function CipherForm({ mode, isAuthenticated = false }: CipherFormProps) {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [caesarShift, setCaesarShift] = useState(3)
  const [vigenereKey, setVigenereKey] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)

  const isEncrypt = mode === 'encrypt'
  const Icon = isEncrypt ? Lock : Unlock
  const title = isEncrypt ? 'Encrypt Message' : 'Decrypt Message'
  const description = isEncrypt
    ? 'Secure your message with Duplex26 encryption'
    : 'Reveal the original message from ciphertext'
  const buttonText = isEncrypt ? 'Encrypt' : 'Decrypt'
  const inputLabel = isEncrypt ? 'Plaintext' : 'Ciphertext'
  const outputLabel = isEncrypt ? 'Ciphertext' : 'Plaintext'
  const inputPlaceholder = isEncrypt
    ? 'Enter your message to encrypt...'
    : 'Enter the encrypted message...'

  async function handleSubmit() {
    setError(null)
    setLoading(true)
    setSaved(false)

    try {
      // Validate parameters
      const validation = validateParams(caesarShift, vigenereKey)
      if (!validation.valid) {
        setError(validation.error || 'Invalid parameters')
        setLoading(false)
        return
      }

      if (!inputText.trim()) {
        setError('Please enter some text')
        setLoading(false)
        return
      }

      // Perform encryption/decryption
      const result = isEncrypt
        ? encrypt(inputText, caesarShift, vigenereKey)
        : decrypt(inputText, caesarShift, vigenereKey)

      setOutputText(result)

      // Only save to history if authenticated
      if (isAuthenticated) {
        const saveResult = await saveToHistory({
          type: mode,
          input_text: inputText,
          output_text: result,
          caesar_shift: caesarShift,
          vigenere_key: vigenereKey,
        })

        if (saveResult.error) {
          console.error('Failed to save to history:', saveResult.error)
        } else {
          setSaved(true)
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(outputText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.error('Failed to copy')
    }
  }

  return (
    <div className="space-y-4">
      {/* Guest Banner */}
      {!isAuthenticated && (
        <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <UserPlus className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-white font-medium">You&apos;re using as a guest</p>
              <p className="text-sm text-slate-400">Sign up to save your history and favorites</p>
            </div>
          </div>
          <Link href="/signup">
            <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white">
              Sign Up Free
            </Button>
          </Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Card */}
        <Card className="bg-slate-900/80 border-purple-500/20 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className={cn(
                'p-2 rounded-lg',
                isEncrypt ? 'bg-purple-500/20' : 'bg-pink-500/20'
              )}>
                <Icon className={cn(
                  'w-5 h-5',
                  isEncrypt ? 'text-purple-400' : 'text-pink-400'
                )} />
              </div>
              <div>
                <CardTitle className="text-white">{title}</CardTitle>
                <CardDescription className="text-slate-400">{description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Caesar Shift */}
            <div className="space-y-2">
              <Label htmlFor="caesarShift" className="text-slate-300">
                Caesar Shift (0-25)
              </Label>
              <Input
                id="caesarShift"
                type="number"
                min={0}
                max={25}
                value={caesarShift}
                onChange={(e) => setCaesarShift(Number(e.target.value))}
                className="bg-slate-800/50 border-slate-700 text-white focus:border-purple-500"
              />
              <p className="text-xs text-slate-500">
                Shifts each letter by this amount
              </p>
            </div>

            {/* Vigenère Key */}
            <div className="space-y-2">
              <Label htmlFor="vigenereKey" className="text-slate-300">
                Vigenère Key
              </Label>
              <Input
                id="vigenereKey"
                type="text"
                value={vigenereKey}
                onChange={(e) => setVigenereKey(e.target.value.replace(/[^A-Za-z]/g, ''))}
                placeholder="SECRET"
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500 uppercase"
              />
              <p className="text-xs text-slate-500">
                Letters only, used for additional encryption layer
              </p>
            </div>

            {/* Input Text */}
            <div className="space-y-2">
              <Label htmlFor="inputText" className="text-slate-300">
                {inputLabel}
              </Label>
              <Textarea
                id="inputText"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={inputPlaceholder}
                rows={6}
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500 resize-none"
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleSubmit}
              disabled={loading || !inputText.trim() || !vigenereKey.trim()}
              className={cn(
                'w-full font-semibold text-white',
                isEncrypt
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                  : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700'
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  {buttonText}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Card */}
        <Card className="bg-slate-900/80 border-purple-500/20 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white">{outputLabel}</CardTitle>
                <CardDescription className="text-slate-400">
                  {isEncrypt ? 'Your encrypted message' : 'The decrypted message'}
                </CardDescription>
              </div>
              {saved && (
                <Badge variant="outline" className="border-green-500/50 text-green-400">
                  <Check className="w-3 h-3 mr-1" />
                  Saved
                </Badge>
              )}
              {outputText && !isAuthenticated && (
                <Badge variant="outline" className="border-yellow-500/50 text-yellow-400">
                  Not saved
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Textarea
                value={outputText}
                readOnly
                placeholder="Result will appear here..."
                rows={12}
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 resize-none font-mono"
              />
              {outputText && (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={copyToClipboard}
                  className="absolute top-2 right-2 text-slate-400 hover:text-white hover:bg-purple-500/20"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              )}
            </div>

            {outputText && (
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-purple-500/50 text-purple-400">
                  Caesar: +{caesarShift}
                </Badge>
                <Badge variant="outline" className="border-pink-500/50 text-pink-400">
                  Vigenère: {vigenereKey.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="border-slate-500/50 text-slate-400">
                  {outputText.length} characters
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
