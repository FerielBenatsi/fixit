import React from 'react'
import logob from '../assets/logoblanc.svg'
import { Link as ScrollLink } from 'react-scroll';
function Footer() {
  return (
    <footer className="bg-black text-white pb-4 "  id="footer">
    <div className="container mx-auto  ">
  
      <div className="flex justify-center ">
        <div className="flex flex-col items-center">
          <img 
            src={logob }
            alt="b/it Logo"
            className="h-10 w-auto mt-4 mb-4" 
          />
       
        </div>
      </div>

      <div className=" grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-800 pt-8 flex justify-around">
   
        <div >
          <h3 className="text-sm font-semibold mb-4">Reach us</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span className="text-sm">0561760645</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
              <span className="text-sm">fix.it@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span className="text-sm">Béjaïa, Algérie</span>
            </div>
          </div>
        </div>

     
     
        <div className="flex justify-center">
          <nav className="flex gap-6">
          <ScrollLink
                to="home-section"
                smooth={true}
                duration={500}
                offset={-80}
                className="text-sm hover:text-blue-500 transition-colors cursor-pointer"
              >
                Home
              </ScrollLink>
              <ScrollLink
                to="about-section"
                smooth={true}
                duration={500}
                offset={-80}
                className="text-sm hover:text-blue-500 transition-colors cursor-pointer"
              >
                About
              </ScrollLink>
              <ScrollLink
                to="footer"
                smooth={true}
                duration={500}
                offset={-80}
                className="text-sm hover:text-blue-500 transition-colors cursor-pointer"
              >
                Contact
              </ScrollLink>
          </nav>
        </div>

       
        <div>
          <h3 className="text-sm font-semibold mb-4">Contactez nous</h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Votre email"
              className="px-3 py-2 bg-gray-800 rounded-l-md text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-md text-sm transition-colors">
              Envoyer
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Laissez-nous votre e-mail et nous vous contacterons dès que possible.
          </p>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-gray-800 text-xs text-gray-400 text-center">
        <p>© 2024 b/it. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
  )
}

export default Footer