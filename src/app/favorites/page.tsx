import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { HistoryList } from '@/components/cipher/history-list'
import { getFavorites } from '@/lib/actions/history'

export default async function FavoritesPage() {
  const { data: favorites, error } = await getFavorites()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
            Favorites
          </h1>
          <p className="text-slate-400 mt-2">
            Your starred encryption and decryption results
          </p>
        </div>

        {error ? (
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        ) : (
          <HistoryList items={favorites || []} showFavoritesOnly />
        )}
      </div>
    </DashboardLayout>
  )
}
