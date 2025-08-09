import React from 'react'
import PrimaryBtn from '../components/PrimaryBtn'

export default function F404page() {
  return (
    <section className='flex justify-center items-center'>
    
        <div className='flex justify-between items-center flex-col'>
        <br />
        <br />
        <br />
        <img src='404.svg' />
        <h1 className='text-xl font-bold normal text-red-600'>NOT FOUND</h1>
        <p className='text-xs'>You've wondered to far.</p>
        <br />
        <div className='flex justify-evenly gap-2'>
            <PrimaryBtn name={'Exit'} dest={"https://google.com"}/>
            <PrimaryBtn name={'Home'} dest={"/"}/>
            
        </div>
        <br />
        <br />
        <br />
        </div>
       
    </section>
  )
}
