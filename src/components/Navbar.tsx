import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
        <Link href="/">Home</Link>
        <Link href="/About">about me</Link>
        <Link href="/Contact">contact me</Link>
    </div>
  )
}

export default Navbar