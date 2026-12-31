
import type { Metadata } from 'next'
import { ClerkProvider, UserButton, Show } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'User Management System',
  description: 'Developed by Ankit Ojha',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/dashboard"
        >
          <header className="flex justify-end items-center p-4 gap-4 h-16">
            <Suspense>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </Suspense>
          </header>

          <main className="flex-1">
            {children}
          </main>
        </ClerkProvider>
      </body>
    </html>
  )
}
