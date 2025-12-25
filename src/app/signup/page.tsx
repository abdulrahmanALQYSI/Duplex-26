'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { signup } from '@/lib/actions/auth'
import { Lock, Mail, KeyRound, Eye, EyeOff, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const OCCUPATION_OPTIONS = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher / Educator' },
  { value: 'software-developer', label: 'Software Developer' },
  { value: 'it-professional', label: 'IT Professional' },
  { value: 'cybersecurity', label: 'Cybersecurity Professional' },
  { value: 'researcher', label: 'Researcher / Academic' },
  { value: 'data-scientist', label: 'Data Scientist / Analyst' },
  { value: 'business', label: 'Business / Finance' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'government', label: 'Government / Public Sector' },
  { value: 'freelancer', label: 'Freelancer / Consultant' },
  { value: 'other', label: 'Other' },
]

interface PasswordStrength {
  score: number
  label: string
  color: string
}

function getPasswordStrength(password: string): PasswordStrength {
  let score = 0

  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password)) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^a-zA-Z0-9]/.test(password)) score++

  if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' }
  if (score <= 4) return { score, label: 'Medium', color: 'bg-yellow-500' }
  return { score, label: 'Strong', color: 'bg-green-500' }
}

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [occupation, setOccupation] = useState<string>('')

  const passwordStrength = useMemo(() => getPasswordStrength(password), [password])

  // Show position field for professional roles
  const showPositionField = occupation && !['student', ''].includes(occupation)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)

    // Check password strength
    if (passwordStrength.score < 3) {
      setError('Please use a stronger password with uppercase, lowercase, numbers, and special characters')
      setLoading(false)
      return
    }

    const result = await signup(formData)

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
    // If no error, the server action will redirect
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Card className="w-full max-w-md relative bg-slate-900/80 border-purple-500/20 backdrop-blur-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
              <KeyRound className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Create Account
          </CardTitle>
          <CardDescription className="text-slate-400">
            Join Duplex26 to secure your messages
          </CardDescription>
        </CardHeader>

        <form action={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                />
              </div>
            </div>

            {/* Occupation Dropdown */}
            <div className="space-y-2">
              <Label className="text-slate-300">
                Occupation / Field <span className="text-slate-500">(optional)</span>
              </Label>
              <Select value={occupation} onValueChange={setOccupation}>
                <SelectTrigger className="w-full bg-slate-800/50 border-slate-700 text-white focus:border-purple-500 [&>span]:text-slate-500 [&[data-state=open]>span]:text-white data-[state=open]:border-purple-500">
                  <div className="flex items-center gap-2 w-full">
                    <User className="w-4 h-4 text-slate-500 shrink-0" />
                    <SelectValue placeholder="Select your field" className="flex-1" />
                  </div>
                </SelectTrigger>
                <SelectContent className="w-full bg-slate-900 border-slate-700 min-w-[var(--radix-select-trigger-width)]">
                  {OCCUPATION_OPTIONS.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="text-slate-300 focus:bg-purple-500/20 focus:text-white cursor-pointer"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <input type="hidden" name="occupation" value={occupation} />
            </div>

            {/* Position/Details field - shown for professional roles */}
            {showPositionField && (
              <div className="space-y-2">
                <Label htmlFor="position" className="text-slate-300">
                  {occupation === 'other' ? 'Please specify' : 'Position / Details'}{' '}
                  <span className="text-slate-500">(optional)</span>
                </Label>
                <Input
                  id="position"
                  name="position"
                  type="text"
                  placeholder={
                    occupation === 'other'
                      ? 'e.g. Architect, Artist, etc.'
                      : occupation === 'student'
                      ? ''
                      : 'e.g. Senior Developer, Professor, etc.'
                  }
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                />
              </div>
            )}

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-300">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div className="space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5, 6].map((level) => (
                      <div
                        key={level}
                        className={cn(
                          'h-1 flex-1 rounded-full transition-all',
                          level <= passwordStrength.score ? passwordStrength.color : 'bg-slate-700'
                        )}
                      />
                    ))}
                  </div>
                  <p className={cn(
                    'text-xs',
                    passwordStrength.score <= 2 ? 'text-red-400' :
                    passwordStrength.score <= 4 ? 'text-yellow-400' : 'text-green-400'
                  )}>
                    {passwordStrength.label} password
                  </p>
                </div>
              )}

              <p className="text-xs text-slate-500">
                Use 8+ characters with uppercase, lowercase, numbers & symbols
              </p>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-slate-300">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  className="pl-10 pr-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col pt-2 pb-6">
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>

            <p className="text-sm text-slate-400 text-center mt-3">
              Already have an account?{' '}
              <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium">
                Sign in
              </Link>
            </p>

            <div className="relative w-full mt-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-purple-500/20" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-slate-900 px-2 text-slate-500">or</span>
              </div>
            </div>

            <Link href="/encrypt" className="w-full mt-4">
              <Button
                type="button"
                variant="outline"
                className="w-full border-purple-500/30 text-slate-300 hover:text-white hover:bg-purple-500/10 hover:border-purple-500/50"
              >
                Continue as Guest
              </Button>
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
