'use client'

import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'

export function LoginButton() {
  const { signInWithGoogle, loading } = useAuth()

  return (
    <Button onClick={signInWithGoogle} disabled={loading}>
      Sign in with Google
    </Button>
  )
}

export function LogoutButton() {
  const { signOut, loading } = useAuth()

  return (
    <Button onClick={signOut} disabled={loading} variant="outline">
      Sign out
    </Button>
  )
}