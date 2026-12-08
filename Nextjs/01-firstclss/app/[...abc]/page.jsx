"use client" //if you want to use client side navigation then you have to use this line at the top of the page.jsx file
import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

function page() {
  const router = useRouter()
  const handleClick = () => {
    router.push('/contact/nestedroute')
  }
  
  return (
    <div>
      <h1>404 not found....</h1>
      <Link href="/contact">Go to Contact</Link>
      <button onClick={handleClick}>Nested Route</button>
    </div>
  )
}

export default page