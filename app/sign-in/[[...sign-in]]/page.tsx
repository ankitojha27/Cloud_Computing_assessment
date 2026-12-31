
import { SignIn } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function SignInPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Suspense fallback={<p>Loading sign-in...</p>}>
        <SignIn
          forceRedirectUrl="/dashboard"
          signUpUrl="/sign-up"
        />
      </Suspense>
    </div>
  )
}
