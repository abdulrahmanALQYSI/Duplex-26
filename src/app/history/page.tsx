import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { HistoryList } from '@/components/cipher/history-list'
import { getHistory } from '@/lib/actions/history'

export default async function HistoryPage() {
  const { data: history, error } = await getHistory()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            History
          </h1>
          <p className="text-slate-400 mt-2">
            View all your past encryption and decryption operations
          </p>
        </div>

        {error ? (
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        ) : (
          <HistoryList items={history || []} />
        )}
      </div>
    </DashboardLayout>
  )
}
