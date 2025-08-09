import React from 'react'
import ConfirmBTN from '../components/ConfirmBTN'
import ExitBTN from '../components/ExitBTN'
import PrimaryBtn from '../components/PrimaryBtn'

export default function Hero() {
  return (
    <>
    <section id='hero'>
    <div className='container flex justify-evenly flex-row-reverse gap-4 items-center'>
        <img src='images/hero4.jpg' alt='IMG hero'/>
    
    <div>
        <h3>WELCOME !!!</h3>
        <p>Step into a world where your favourite comics and manga come to life.
       we've got something for every fan. Explore shelves filled with apparel, figures, posters, accessories and more. all inpired by the stories and characters you love.</p>
        <div className='btn-conainer'>
        <ExitBTN name={'Leave'} destination={"https://google.com"}/>
        <ConfirmBTN destination='shop' name={'Browse shop'} />
        </div>
    </div>
    </div>
    </section>
    <section className='flex items-center justify-center flex-col'>
    <br />
    <h2 className='text-2xl'>Categories</h2>
    
    <hr className='bg-blue-800 h-1 border-0 w-15 rounded-2xl p-4'/>
    <br />
    <br />

      <div className='container text-center flex items-center justify-center flex-col gap-9'>
        <div className='container flex justify-center items-center flex-col gap-6 py-7 sm:flex-row-reverse'>
            <img src={'images/merch1.png'} alt='image' className='h-60 w-60'/>
            <div className='flex flex-col gap-2 sm:max-w-150'>
              <h3 className='text-2xl text-red-400'>Comics.</h3>

              <p className='py-4'>We offer merch from all your favourite comics, DC or Marvel. If you cant seem to find your favourite characters, Reach out and we will add it for you.</p>
              <PrimaryBtn name={"Start shopping"} dest={"shop"}/>
            </div>
        </div>

        <div className='flex justify-center items-center flex-col gap-6 py-7 sm:flex-row'>
           <img src={'images/merch2.png'} alt='image' className='h-60 w-60'/>
            <div className='flex flex-col gap-2 sm:max-w-150'>
              <h3 className='text-2xl text-red-400'>Anime.</h3>

              <p className='py-4'>We are personaly anime fans, Which means that youll definetely see more abine merch than other merch :/ Youre welcome.</p>
              <PrimaryBtn dest={'shop'} name={"Start shopping"}/>
            </div>
        </div>

        <div className='flex justify-center items-center flex-col gap-6 py-7 sm:flex-row-reverse'>
             <img src={'images/merch3.png'} alt='image' className='h-60 w-60'/>
            <div className='flex flex-col gap-2 sm:max-w-150'>
              <h3 className='text-2xl text-red-400'>Other series.</h3>

              <p className='py-4'>We also have merch for other personal series, so you just might run into merch from your favourite show. Send us your own designs or artworks</p>
              <PrimaryBtn dest={'shop'} name={"Start shopping"}/>
              <br />
            </div>
        </div>
      </div>
    </section>
    </>
  )
}
