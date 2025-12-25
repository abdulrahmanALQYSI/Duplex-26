import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { CipherForm } from '@/components/cipher/cipher-form'
import { getUser } from '@/lib/actions/auth'

export default async function EncryptPage() {
  const user = await getUser()
  const isAuthenticated = !!user

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Encrypt
          </h1>
          <p className="text-slate-400 mt-2">
            Transform your plaintext into secure ciphertext using Duplex26
          </p>
        </div>
        <CipherForm mode="encrypt" isAuthenticated={isAuthenticated} />
      </div>
    </DashboardLayout>
  )
}
