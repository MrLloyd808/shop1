import React from 'react'
import { Link } from 'react-router'

export default function PrimaryBtn({dest, name}) {
  return (
    <>
        <Link to={dest} className=''>
          <button className='saint'>{name}</button>
        </Link>
    </>
  )
}
