import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'

async function HomeContent() {
  const { isAuthenticated } = await auth()

  // Signed-in users go straight to the dashboard
  if (isAuthenticated) {
    redirect('/dashboard')
  }

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-6 text-center px-4">
      <h1 className="text-4xl font-bold">Welcome to User Management System</h1>

      <p className="text-gray-500">You are not logged in.</p>

      <Link
        href="/sign-in"
        className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800"
      >
        Click here to login
      </Link>

      <p className="text-sm text-gray-500">
        Don&apos;t have an account?{' '}
        <Link href="/sign-up" className="text-purple-700 underline">
          Sign up
        </Link>
      </p>
    </div>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<p className="p-4">Loading...</p>}>
      <HomeContent />
    </Suspense>
  )
}
