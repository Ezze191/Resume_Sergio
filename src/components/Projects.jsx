import React from 'react'
import { Folder, ExternalLink, Github } from 'lucide-react'
import SubenIMG from '../imgs/1.png'
import FullControliMG from '../imgs/2.png'

const projects = [
  {
    id: 1,
    title: 'RollControl',
    description: 'This is a software that manages the inventory control of the types of rolls of the Milenio newspaper.',
    technologies: ['C#', 'Windows Forms', 'MySQL'],
    github: 'https://github.com/Ezze191/RollControl.git',
    image: 'https://private-user-images.githubusercontent.com/162271736/464833235-88974d46-867f-4edf-b96f-6769871ae240.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjE3MTY4NjcsIm5iZiI6MTc2MTcxNjU2NywicGF0aCI6Ii8xNjIyNzE3MzYvNDY0ODMzMjM1LTg4OTc0ZDQ2LTg2N2YtNGVkZi1iOTZmLTY3Njk4NzFhZTI0MC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDI5JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAyOVQwNTQyNDdaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT01YzZmMjZmM2RjMzVkMThiZmI3ZDIxMmU1NzgwMDQ5ZWE0YWRkZThlYjE1NjdmNTllYzhjYWNiZWQ3NGZkOGNlJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.JS4fVKc8QUzD4CFSXn4OFis5LiuVix4ErnOO0vgFjH4',
    fallbackColor: 'bg-gradient-to-br from-blue-400 to-blue-600'
  },
  {
    id: 2,
    title: 'Subscription System',
    description: 'System to manage internal subscriptions to Milenio for better control',
    technologies: ['React', 'Laravel', 'Bootstrap', 'MySQL'],
    github: 'https://github.com/Ezze191/Sistema-de-Suscripciones.git',
    image: 'https://private-user-images.githubusercontent.com/162271736/464850849-7dd3b0aa-3808-404a-98ae-4854f0ec4acb.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjE3MTY5MTUsIm5iZiI6MTc2MTcxNjYxNSwicGF0aCI6Ii8xNjIyNzE3MzYvNDY0ODUwODQ5LTdkZDNiMGFhLTM4MDgtNDA0YS05OGFlLTQ4NTRmMGVjNGFjYi5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDI5JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAyOVQwNTQzMzVaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT05YmFjYjlmOWIwMDM5NzFmN2ZjZGIyNDA1M2E0ZmNjODdjMzNhMDhhNGJkZDUxMTIxODg2NzQ1YTk3OTRhNDI3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.h2KGLPyQSVCZparb-VzioGYJaZ-jhlQ4vg9VSNI4U_k',
    fallbackColor: 'bg-gradient-to-br from-purple-400 to-purple-600'
  },
  {
    id: 3,
    title: 'Coffe Management',
    description: 'System Software Project that can manage purchases and sales of cafeterias, allowing them greater control over their products.',
    technologies: ['C#', 'Windows Forms', 'MySQL'],
    github: 'https://github.com/Ezze191/CoffeManagement.git',
    image: 'https://private-user-images.githubusercontent.com/162271736/464856797-8134bb46-8742-4646-8273-657a40b74f8d.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjE3MTY5ODUsIm5iZiI6MTc2MTcxNjY4NSwicGF0aCI6Ii8xNjIyNzE3MzYvNDY0ODU2Nzk3LTgxMzRiYjQ2LTg3NDItNDY0Ni04MjczLTY1N2E0MGI3NGY4ZC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDI5JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAyOVQwNTQ0NDVaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT00NzI2NmEyYjRhYmEyNDI4NDMzZDYwZTRmNTgxNmU1MGE2ZTRkZTc5YzgzZWRjNmY3NGMyNzk2ODYxOTEwYTg0JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.-m9lRYwsUTctdo5--B3K-tagKZEyYEkKBJbwFLZ_h3k',
    fallbackColor: 'bg-gradient-to-br from-cyan-400 to-cyan-600'
  },
  {
    id: 4,
    title: 'UneTT',
    description: 'Android mobile application of a social network focused on students of the Technological University of Torreón that connects with groups and the community.',
    technologies: ['HTML', 'CSS', 'JS', 'PHP', 'Firebase', 'MySQL', 'Kotlin'],
    github: 'https://github.com/tu-usuario/social-analytics',
    image: 'https://private-user-images.githubusercontent.com/162271736/464863700-dfc5d468-5951-417c-aaf7-4d0e012a4cb5.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjE3MTcwMTksIm5iZiI6MTc2MTcxNjcxOSwicGF0aCI6Ii8xNjIyNzE3MzYvNDY0ODYzNzAwLWRmYzVkNDY4LTU5NTEtNDE3Yy1hYWY3LTRkMGUwMTJhNGNiNS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMDI5JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTAyOVQwNTQ1MTlaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT00ODQzYTIxM2E1ZTMyMzM3MzVmODllMjVmZTAxYTcyNjU2OGVkYTlkMWFiZTIwYzc3YmJmNzg1ZTIxYTY0NDc2JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.AMXmJq5-lIBAivC8OAZH3euRIIwGCH9grX3q2HYH7mY',
    fallbackColor: 'bg-gradient-to-br from-pink-400 to-pink-600'
  },
  {
    id: 5,
    title: 'FullControl',
    description: 'Inventory management system and merchandise collection system for a grocery store or stationery store, keeping a history of all entries and exits.',
    technologies: ['Angular', 'Laravel', 'NodejS', 'Express', 'MySQL'],
    github: 'https://github.com/Ezze191/FullControl-front.git',
    image: FullControliMG,
    fallbackColor: 'bg-gradient-to-br from-pink-400 to-pink-600'
  },
  {
    id: 6,
    title: 'Suben Admin',
    description: 'Project carried out for the hackathon that consists of tracking buses to have greater control',
    technologies: ['Angular', 'NodejS', 'Express', 'MySQL', 'Tailwind CSS', 'Docker'],
    github: 'https://github.com/Ezze191/Suben-frontend.git',
    image: SubenIMG,
    fallbackColor: 'bg-gradient-to-br from-pink-400 to-pink-600'
  }
]

const Projects = () => {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg">
          <Folder className="text-primary-600 dark:text-primary-400" size={32} />
        </div>
        <h2 className="section-title">Featured Projects</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            {/* Imagen/Banner del proyecto */}
            <div className="h-48 relative overflow-hidden bg-gray-100 dark:bg-gray-700">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.classList.add(project.fallbackColor);
                }}
              />
            </div>

            {/* Contenido del proyecto */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>

              {/* Tecnologías */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Enlaces */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Github size={20} />
                  <span className="font-medium">Code</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

