
import { SignUp } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function SignUpPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Suspense fallback={<p>Loading sign-up...</p>}>
        <SignUp
          forceRedirectUrl="/dashboard"
          signInUrl="/sign-in"
        />
      </Suspense>
    </div>
  )
}
