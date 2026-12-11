import { IconArrowLeft } from '@tabler/icons-react';
import Link from 'next/link';
import React from 'react'

const page = () => {
  return (
    <div className="flex flex-col gap-3 justify-center items-center min-h-screen w-full ">
        <p className="text-sm">API Docs Coming soon...</p>
        <Link href={"/"} className="bg-[#1A0E08] text-neutral-100 px-4 py-2 rounded-xl text-sm cursor-pointer flex justify-center items-center gap-1 "><IconArrowLeft size={15} />back to home</Link>
    </div>
  )
}

export default page