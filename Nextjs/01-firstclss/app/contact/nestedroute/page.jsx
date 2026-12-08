import React from 'react'
import Link from 'next/link'

function page() {
    const obj = [
        {id: 1, name: "laptop"},
        {id: 2, name: 'mobile'},
        {id: 3, name: 'tablet'},
    ]
  return (
    <div>
      <h1>Nested Route page</h1>
      <ul>
        {
        obj.map((item) => (
          <div>
            <Link href={`/${item.name}`}>{item.name}</Link>
          </div>
        ))
        }
      </ul>
    </div>
  )
}

export default page