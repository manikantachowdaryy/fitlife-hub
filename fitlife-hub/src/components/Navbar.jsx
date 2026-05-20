import { Link } from 'react-router-dom'
import { useState } from 'react'
import { FaBars } from 'react-icons/fa'

function Navbar() {
  const [menu, setMenu] = useState(false)

  return (
    <nav className='navbar'>
      <h2>FitLife Hub</h2>

      <div className='menu-icon' onClick={() => setMenu(!menu)}>
        <FaBars />
      </div>

      <ul className={menu ? 'nav-links active' : 'nav-links'}>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/services'>Services</Link></li>
        <li><Link to='/gallery'>Gallery</Link></li>
        <li><Link to='/contact'>Contact</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar