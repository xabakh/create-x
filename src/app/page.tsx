'use client'

import { useAuth } from '@/hooks/useAuth'
import { LoginButton, LogoutButton } from '@/components/auth/AuthButtons'

export default function Home() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-4xl font-bold">News App</h1>

      {user ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-lg">Welcome, {user.email}</p>
          <LogoutButton />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <p className="text-lg">Please sign in to continue</p>
          <LoginButton />
        </div>
      )}
    </main>
  )
}