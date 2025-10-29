import React from 'react'
import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
  {
    id: 1,
    title: 'Software Developer and Technical Support',
    company: 'Multimedios',
    period: 'Jaunary 2025 - July 2025',
    description: [
      `I held a temporary internship, providing technical support and maintenance for computer equipment, including software installation and configuration. I also developed web applications to optimize inventory management, integrating various technologies to address specific needs in the area.`
    ],
    technologies: ['React', 'Node.js', 'MySql', 'Laravel', 'Git']
  },
  {
    id: 2,
    title: 'Jr Software Developer',
    company: 'Fleetco',
    period: 'August 2025 - Now',
    description: [
      'Develop modules in web applications',
      'Creation and integration of APIs',
      'Collaboration with the development team through GitHub',
      'Deployment on Google Cloud'
    ],
    technologies: ['React', 'Express', 'Postgres', 'Docker']
  },
]

const Experience = () => {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg">
          <Briefcase className="text-primary-600 dark:text-primary-400" size={32} />
        </div>
        <h2 className="section-title">Work experience</h2>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                  {exp.title}
                </h3>
                <p className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-2">
                  {exp.company}
                </p>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Calendar size={18} />
                <span className="font-medium">{exp.period}</span>
              </div>
            </div>

            <ul className="space-y-2 mb-4">
              {exp.description.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-primary-500 mt-1.5">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience

