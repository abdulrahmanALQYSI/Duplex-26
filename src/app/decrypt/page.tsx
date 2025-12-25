import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { CipherForm } from '@/components/cipher/cipher-form'
import { getUser } from '@/lib/actions/auth'

export default async function DecryptPage() {
  const user = await getUser()
  const isAuthenticated = !!user

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Decrypt
          </h1>
          <p className="text-slate-400 mt-2">
            Reveal the original message from Duplex26 encrypted ciphertext
          </p>
        </div>
        <CipherForm mode="decrypt" isAuthenticated={isAuthenticated} />
      </div>
    </DashboardLayout>
  )
}
