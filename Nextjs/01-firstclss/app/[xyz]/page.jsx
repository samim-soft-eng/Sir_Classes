import React from 'react'

async function page({params}) {
    const {xyz} = await params
    console.log(xyz)
  return (
    <div>
        <h1>404 not found....in xyz</h1>
        <h2>My Product: {xyz}</h2>
    </div>
  )
}

export default page