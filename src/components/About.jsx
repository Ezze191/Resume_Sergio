import React from 'react'
import { User } from 'lucide-react'

const About = () => {
  return (
    <section className="mb-16 animate-slide-up">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-lg">
            <User className="text-primary-600 dark:text-primary-400" size={32} />
          </div>
          <h2 className="section-title">About me</h2>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300">
          <p className="mb-4">
            Software developer with knowledge in cross-platform development and experience in information technology. I stand out for my ability to work in a team, adapt quickly to new environments, and enthusiastically take on challenges. Passionate about technology and continuous learning, I constantly seek to incorporate new tools and methodologies that drive innovation and efficiency in each project.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About

