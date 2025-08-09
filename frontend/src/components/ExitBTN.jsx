import React from 'react'
import { Link } from 'react-router'

export default function ExitBTN({destination, name}) {
  return (
    <>
        <Link to={destination}><button className='exitbtn'>{name}</button></Link>
    </>
  )
}
