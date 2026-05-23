import FadeIn from '../components/FadeIn'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white/5">
      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
            Get In Touch
          </h2>
          <p className="text-gray-400 mb-10">
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="mailto:neerajapalla0613@gmail.com"
              className="flex items-center gap-3 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all duration-200 hover:scale-105">
              <FaEnvelope /> Email Me
            </a>
            <a href="https://github.com/Neeraja0613" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white rounded-full font-medium transition-all duration-200">
              <FaGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/neeraja-palla-353268291/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white rounded-full font-medium transition-all duration-200">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}