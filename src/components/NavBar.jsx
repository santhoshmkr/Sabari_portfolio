import logo from '../assets/logo.png'
import { FaLinkedin,FaGithub,FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';


const NavBar = () => {
  return (
    <nav className=" mb-20 flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        <img className=' w-32' src={logo} alt="" />
      </div>
      <Link to={'/works'}>My works</Link>
     
    </nav>
  )
}

export default NavBar
