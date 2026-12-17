import type { ReactNode } from 'react'
import loginBg from '../../../assets/login-bg.jpg'
import { ConstellationPattern } from '../../../components/brand/ConstellationPattern'
import { KloudspotLogo } from '../../../components/brand/KloudspotLogo'

interface AuthLayoutProps {
  children: ReactNode
  headline?: string
  subtitle?: string
}

export function AuthLayout({
  children,
  headline = 'Welcome to the\nCrowd Management System',
  subtitle,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 sm:px-8 lg:px-16">
      <img
        src={loginBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/55 to-slate-950/65"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-10 lg:flex-row lg:gap-16">
        <section className="max-w-xl text-center lg:pl-6 lg:text-left">
          <h1 className="whitespace-pre-line text-3xl font-semibold leading-snug tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.35rem] lg:leading-[1.22]">
            {headline}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-200/90 sm:text-base">
              {subtitle}
            </p>
          )}
        </section>

        <section className="w-full max-w-[380px] shrink-0 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10">
          <div className="relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br from-[#174a4c] via-[#0e3436] to-[#082224] px-6">
            <ConstellationPattern className="absolute inset-0 h-full w-full text-teal-200" />
            <KloudspotLogo className="relative z-10" iconSize={28} />
          </div>

          <div className="px-6 py-7 sm:px-7">{children}</div>
        </section>
      </div>
    </main>
  )
}
