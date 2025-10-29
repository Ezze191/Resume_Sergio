import React from 'react'
import { Mail, MessageSquare, Send, Linkedin, Github, Twitter } from 'lucide-react'

const Contact = () => {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg">
          <MessageSquare className="text-primary-600 dark:text-primary-400" size={32} />
        </div>
        <h2 className="section-title">Contacto</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Información de contacto */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
            ¡Hablemos!
          </h3>
          
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Estoy siempre abierto a nuevas oportunidades, colaboraciones y proyectos interesantes. 
            No dudes en contactarme si quieres charlar sobre tecnología o algún proyecto.
          </p>

          <div className="space-y-4 mb-8">
            <a 
              href="mailto:tu.email@ejemplo.com"
              className="flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <div className="bg-primary-100 dark:bg-primary-900 p-2 rounded-lg">
                <Mail size={20} className="text-primary-600 dark:text-primary-400" />
              </div>
              <span className="font-medium">tu.email@ejemplo.com</span>
            </a>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">
              Encuéntrame también en:
            </p>
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com/in/tu-perfil"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
              >
                <Linkedin size={24} className="text-primary-600 dark:text-primary-400" />
              </a>
              <a 
                href="https://github.com/tu-usuario"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
              >
                <Github size={24} className="text-primary-600 dark:text-primary-400" />
              </a>
              <a 
                href="https://twitter.com/tu-usuario"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
              >
                <Twitter size={24} className="text-primary-600 dark:text-primary-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Formulario de contacto */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
            Envíame un mensaje
          </h3>
          
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                Nombre
              </label>
              <input 
                type="text"
                id="name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                Email
              </label>
              <input 
                type="email"
                id="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="tu.email@ejemplo.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                Mensaje
              </label>
              <textarea 
                id="message"
                rows="4"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Cuéntame sobre tu proyecto..."
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Send size={20} />
              <span>Enviar Mensaje</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

