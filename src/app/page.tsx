import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  KeyRound,
  Lock,
  Unlock,
  History,
  Star,
  Shield,
  Zap,
  Code,
  ArrowRight,
} from 'lucide-react'
import { getUser } from '@/lib/actions/auth'
import { Navbar } from '@/components/layout/navbar'

export default async function LandingPage() {
  const user = await getUser()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <div className="relative">
        {/* Header */}
        {user ? (
          <Navbar userEmail={user.email} />
        ) : (
          <header className="container mx-auto px-4 py-6">
            <nav className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
                  <KeyRound className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Duplex26
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Link href="/login">
                  <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-purple-500/10">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                    Get Started
                  </Button>
                </Link>
              </div>
            </nav>
          </header>
        )}

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm mb-8">
            <Shield className="w-4 h-4" />
            Double-Layer Encryption
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Secure Your Messages with
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Duplex26 Cipher
            </span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
            Combine the power of Caesar and Vigenère ciphers into one unbreakable encryption.
            Protect your secrets with double-layer cryptography.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8">
                Start Encrypting
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 px-8">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Demo Preview */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 pointer-events-none" />
            <Card className="max-w-4xl mx-auto bg-slate-900/80 border-purple-500/20 backdrop-blur-xl overflow-hidden">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                    <div className="flex items-center gap-2 mb-3">
                      <Lock className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-slate-400">Plaintext</span>
                    </div>
                    <p className="text-white font-mono">Hello World!</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                    <div className="flex items-center gap-2 mb-3">
                      <Unlock className="w-4 h-4 text-pink-400" />
                      <span className="text-sm text-slate-400">Ciphertext</span>
                    </div>
                    <p className="text-white font-mono">Wvccs Hsfco!</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Powerful Features
          </h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-12">
            Everything you need to secure your messages and manage your encryption history
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={Lock}
              title="Encrypt"
              description="Transform plaintext into unreadable ciphertext with double-layer encryption"
              color="purple"
            />
            <FeatureCard
              icon={Unlock}
              title="Decrypt"
              description="Reveal original messages using your secret Caesar shift and Vigenère key"
              color="pink"
            />
            <FeatureCard
              icon={History}
              title="History"
              description="All your operations are automatically saved for easy reference"
              color="blue"
            />
            <FeatureCard
              icon={Star}
              title="Favorites"
              description="Star important encryptions to quickly find them later"
              color="yellow"
            />
          </div>
        </section>

        {/* How It Works Section */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            How Duplex26 Works
          </h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-12">
            Two classical ciphers combined for enhanced security
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <StepCard
              step={1}
              title="Caesar Cipher"
              description="First, each letter is shifted by a fixed number (0-25)"
              icon={Zap}
            />
            <StepCard
              step={2}
              title="Vigenère Cipher"
              description="Then, a keyword applies variable shifts to each letter"
              icon={Code}
            />
            <StepCard
              step={3}
              title="Double Security"
              description="The combination creates a much stronger encryption"
              icon={Shield}
            />
          </div>

          <div className="mt-12 text-center">
            <Card className="inline-block bg-slate-900/80 border-purple-500/20 backdrop-blur-xl">
              <CardContent className="p-6">
                <code className="text-purple-400 text-lg">
                  Encrypt = Vigenère(Caesar(text, shift), key)
                </code>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <Card className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/20 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Secure Your Messages?
              </h2>
              <p className="text-slate-300 max-w-xl mx-auto mb-8">
                Create your free account and start encrypting messages with Duplex26 today.
              </p>
              <Link href="/signup">
                <Button size="lg" className="bg-white text-purple-900 hover:bg-slate-100 font-semibold px-8">
                  Create Free Account
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
                <KeyRound className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Duplex26
              </span>
            </div>
            <p className="text-slate-600 text-xs">
              Developed by Mira Nizar Mohammad Saleh &{' '}
              <a
                href="https://github.com/abdulrahmanALQYSI"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Abdulrahman Hisham Alqaysi
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: React.ElementType
  title: string
  description: string
  color: 'purple' | 'pink' | 'blue' | 'yellow'
}) {
  const colorClasses = {
    purple: 'bg-purple-500/20 text-purple-400',
    pink: 'bg-pink-500/20 text-pink-400',
    blue: 'bg-blue-500/20 text-blue-400',
    yellow: 'bg-yellow-500/20 text-yellow-400',
  }

  return (
    <Card className="bg-slate-900/80 border-purple-500/20 backdrop-blur-xl hover:border-purple-500/40 transition-colors">
      <CardContent className="p-6">
        <div className={`inline-flex p-3 rounded-lg ${colorClasses[color]} mb-4`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
      </CardContent>
    </Card>
  )
}

function StepCard({
  step,
  title,
  description,
  icon: Icon,
}: {
  step: number
  title: string
  description: string
  icon: React.ElementType
}) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-lg mb-4">
        {step}
      </div>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  )
}
