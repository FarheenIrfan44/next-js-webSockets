"use client"
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import path from 'node:path/win32'

const Header = () => {
    const pathname = usePathname();
  return (
    <header>
        <div className='main-container innner'>
            <Link href="/">
            <Image src="logo.svg" alt='Coin pulse logo' width={132} height={40}></Image>
            </Link>

            <nav>
                <Link href='/' className={cn('nav-link', {
                    'is-active': pathname === '/',
                    'is-home' : true
                })}>Home </Link>
                <p>Serach Modal</p>
                <Link href="/coins" className={cn('nav-links' , {
                    'is-sctive' : pathname === '/coins'
                })}>All Coins</Link>

            </nav>
        </div>
    </header>
  )
}

export default Header
