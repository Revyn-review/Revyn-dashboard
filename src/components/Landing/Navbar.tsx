import { Show, UserButton } from '@clerk/nextjs';
import { IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';
import React from 'react'

const Navbar = () => {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="text-lg sm:text-xl font-semibold font-sans tracking-tigh">
            Revyn<span className="text-orange-500">.</span>dev
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <Link
            href="#features"
            className="transition-colors hover:text-zinc-100"
          >
            Features
          </Link>

          <Link
            href="#how-it-works"
            className="transition-colors hover:text-zinc-100"
          >
            How it works
          </Link>

          <Link href="#demo" className="transition-colors hover:text-zinc-100">
            Demo
          </Link>
        </div>

        <Show when="signed-out">
          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="hidden text-sm text-zinc-400 transition-colors hover:text-white sm:block"
            >
              Sign in
            </Link>

            <Link
              href="/sign-up"
              className="group inline-flex items-center gap-2 rounded-full  bg-linear-to-b from-orange-300 via-orange-400 to-orange-600 px-4 py-2 text-sm font-medium text-white transition-all"
            >
              Get started
              <IconArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Show>

        <Show when="signed-in">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm text-zinc-400 transition-colors hover:text-orange-300"
            >
              Dashboard
            </Link>

            <UserButton />
          </div>
        </Show>
      </nav>
  )
}

export default Navbar