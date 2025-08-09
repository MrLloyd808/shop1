import React, { useState } from 'react'
import "./App.css"
import { Link, NavLink } from 'react-router';
import { RxCross2 } from "react-icons/rx";
import { LuShoppingCart } from "react-icons/lu";
import { RxHamburgerMenu } from "react-icons/rx";


export default function Navbar() {
    const [hamBool, setHamBool] = useState()
    console.log(hamBool)

  return (
   <nav id='header'>
     <div className='container flex justify-between'>
    <h3 id='title'>
       <Link to="/">Comic Store</Link>
    </h3>
    <div className='navigation'>
     <NavLink to={'/cart'} className={'a-a flex justify-center items-center '}>
     <button className=''><LuShoppingCart className='cart-1 text-lg' id='cart'/>
     </button>

     </NavLink>
<div className='hamburger' id='ham' onClick={() => setHamBool(hamBool ? false : true)}>
    {!hamBool ? <RxHamburgerMenu /> : <RxCross2 />}
</div>
     <ul className={hamBool ? "show" : "hide"} id='navSec'>
       <NavLink to={"contact"}> <li>Contact</li></NavLink>
       <NavLink to={"about"}> <li>About</li></NavLink>
       <NavLink to={"shop"}> <li>Shop</li></NavLink>
       <NavLink to={"wishlist"}> <li>Wishlist</li></NavLink>
     </ul>

     </div>
     </div>
   </nav>
  )
}