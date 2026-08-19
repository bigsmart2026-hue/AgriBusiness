import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { seedDemoUsers } from '../lib/seedUsers'

export default function SeedPage() {
  const nav = useNavigate()
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSeed = async () => {
    setLoading(true)
    const res = await seedDemoUsers()
    setResults(res)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className="card p-8 max-w-md w-full text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-agri-100 flex items-center justify-center mx-auto">
          <CheckCircle className="w-7 h-7 text-agri-600" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-stone-800">Seed Demo Users</h1>
          <p className="text-sm text-stone-500 mt-1">
            Creates all 6 demo accounts in Firebase Auth + Firestore.
          </p>
        </div>

        <button onClick={handleSeed} disabled={loading} className="btn-primary w-full">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          {loading ? 'Creating...' : 'Create Demo Users'}
        </button>

        {results && (
          <div className="space-y-2 text-left">
            {results.map((r) => (
              <div key={r.email} className={`flex items-center gap-2 text-xs p-2 rounded-lg ${r.status === 'created' ? 'bg-emerald-50 text-emerald-700' : r.status === 'already exists' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>
                {r.status === 'created' ? <CheckCircle className="w-3.5 h-3.5 shrink-0" /> : r.status === 'already exists' ? <CheckCircle className="w-3.5 h-3.5 shrink-0" /> : <XCircle className="w-3.5 h-3.5 shrink-0" />}
                <span className="font-medium">{r.email}</span>
                <span className="ml-auto">{r.status}</span>
              </div>
            ))}
            <button onClick={() => nav('/')} className="btn-secondary w-full mt-4">Go Home</button>
          </div>
        )}
      </div>
    </div>
  )
}
