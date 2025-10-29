import React from 'react'
import { GraduationCap, Award, ExternalLink } from 'lucide-react'

const education = [
  {
    id: 1,
    degree: 'Multiplatform Software Development Engineering',
    institution: 'Universidad Tecnológica De Torreon',
    period: '2023 - Now',
    description: 'Specialization in Multiplatform Software Development',
  },
]

const certifications = [
  {
    id: 1,
    name: 'INTRODUCTION TO NETWORKS',
    issuer: 'CISCO',
    year: '2023',
    url: 'https://drive.google.com/file/d/1DeGBu2DkjV7yumqzj_wBlVeD_22vQ-vF/view?usp=drive_link'
  },
  {
    id: 2,
    name: 'Switching, Routing and Wireless Essentials',
    issuer: 'CISCO',
    year: '2024',
    url: 'https://drive.google.com/file/d/1N8BesR-5znnRJiNn0jzdQNgA7CX7tDMo/view?usp=drive_link'
  },
]

const Education = () => {
  return (
    <section className="mb-16">
      {/* ... código de educación existente ... */}

      {/* Certificaciones */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
          <Award className="text-green-600 dark:text-green-400" size={32} />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Certifications</h3>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {certifications.map((cert) => (
          <a
            key={cert.id}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-green-500 cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-gray-800 dark:text-gray-100 flex-grow">
                {cert.name}
              </h4>
              <ExternalLink 
                size={18} 
                className="text-green-600 dark:text-green-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" 
              />
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
              {cert.issuer}
            </p>
            <p className="text-green-600 dark:text-green-400 font-semibold text-sm">
              {cert.year}
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Education