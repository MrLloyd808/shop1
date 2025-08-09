
import { Routes, Route, NavLink } from 'react-router'
import Footer from './sections/footer'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import F404page from './sections/404page'

function App() {

  return (
    <>
      <header>
         <Navbar />
      </header>
      <main>
        <Routes>
        <Route index element={<Hero />} />
        <Route path='products' element={<h3>hy world</h3>} />
        <Route path='about' element={''} />
        <Route path='contact' element={<h3>contact me</h3>} />
        <Route path='*' element={<F404page />} />
      </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default App

