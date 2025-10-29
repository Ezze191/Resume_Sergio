import React from 'react'
import { Mail, MapPin, Phone, Linkedin, Github } from 'lucide-react'
import profilePhoto from '../imgs/PERFILE PHOTO.png'


const Header = () => {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 shadow-xl animate-fade-in">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Foto de perfil */}
          <div className="flex-shrink-0">
            <div className="w-40 h-40 rounded-full bg-white p-1 shadow-2xl">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-200 to-primary-400 flex items-center justify-center text-6xl font-bold text-primary-800">
                <img src={profilePhoto} alt="Sergio Gonzalez Acosta" className="w-full h-full rounded-full object-cover" />
              </div>
            </div>
          </div>
          
          {/* Información principal */}
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-5xl font-bold mb-2">SERGIO GONZALEZ ACOSTA</h1>
            <h2 className="text-2xl font-light mb-4 text-primary-100">Software Developer</h2>
            
            {/* Información de contacto */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>sgonzale191@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+52 8717689344</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Torreon Coahuila, Mexico</span>
              </div>
            </div>
            
            {/* Enlaces sociales */}
            <div className="flex gap-4 mt-6 justify-center md:justify-start">
              <a 
                href="https://www.linkedin.com/in/sergio-gonzalez-acosta-49277a344/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 transition-colors p-3 rounded-full"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/Ezze191" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 transition-colors p-3 rounded-full"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

