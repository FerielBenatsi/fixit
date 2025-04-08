
import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import logo from '../assets/logo.svg';
import Button from '@mui/material/Button';
import { RegistrationModal } from './Modals/Registrationmodal';
import Login from './Modals/login'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const [links] = useState([
    { name: "Home", target: "home-section" },
    { name: "About", target: "about-section" },
    { name: "Contact", target: "footer" }
  ]);


    return (
    <div style={{
      position: 'fixed', 
      top: 0,
      left: 0,
      width: '100%', 
      zIndex: 40, 
      backgroundColor: 'white', 
    }}
     className='text-black flex justify-between  pt-7 border-b-1 border-gray-300 pb-2  '>

    <div id='logo' >
      <img src={logo} alt=""  className='h-8 w-auto ml-5' style={{ display: 'block' }} />
    </div>

    <nav className='flex'>
        <ul className='flex space-x-6 mr-6 justify-between gap-8'>
        {links.map((link) => (
            <li key={link.name}>
              <ScrollLink
                to={link.target}
                smooth={true}
                duration={500}
                offset={-80} 
                className="text-gray-400 font-medium text-[12px] hover:text-blue-500 transition-colors cursor-pointer"
              >
                {link.name}
              </ScrollLink>
            </li>
          ))}
        </ul>
        <div className='flex space-x-3 gap-x-3 pl-10 mr-5 border-l-1 border-gray-300'>
        <Button 
           sx={{
            background :'none' ,
            color: '#4375F2',
            borderRadius: '50px', 
            padding :'6px     10px',
            border : '1px solide #4375F2',
            fontSize: '9px',
            fontWeight: 'BOLD', 
            
            '&:hover': {
              background :'rgba(67,117,242,0.11)' ,
             boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)',
              transform: 'scale(1.02)' 
            }
          }}
        variant="outlined"
        onClick={() => setIsLoginModalOpen(true)}
        >Se connecter</Button>
        <Button 
        
        sx={{
          boxShadow :'none',
          backgroundColor: '#4375F2',
          color: 'white', 
          borderRadius: '50px', 
         padding :'6px 10px',
          fontSize: '9px',
          fontWeight: 'bold',
          '&:hover': {
            backgroundColor: '#4375F2', 
            transform: 'scale(1.02)' 
          }
        }}
        variant="contained"
        
        onClick={() => setIsOpen(true)}>Créer un compte</Button>
         <RegistrationModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    
        </div>
      </nav>

      <Login 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>



  )
}

export default Navbar;