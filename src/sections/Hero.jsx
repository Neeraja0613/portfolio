import { motion } from 'framer-motion'
import { Parallax } from 'react-scroll-parallax'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f0f0f]">
      <Parallax speed={-20} className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl" />
      </Parallax>

      <div className="text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-purple-400 font-medium mb-4 tracking-widest text-sm uppercase">
          Hey there, I'm
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
          Neeraja Palla
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-6">
          Aspiring Data Engineer & Analytics Enthusiast
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-500 mb-10 max-w-lg mx-auto leading-relaxed">
          Engineering student passionate about turning raw data into meaningful insights —
          through pipelines, dashboards, and automation.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap">
          <a href="#projects"
            className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all duration-200 hover:scale-105">
            View My Work
          </a>
          <a href="#contact"
            className="px-8 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white rounded-full font-medium transition-all duration-200">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  )
}