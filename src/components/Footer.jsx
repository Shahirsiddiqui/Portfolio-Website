import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart, Code } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  // Simple footer - keeps it clean

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/Shahirsiddiqui',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/shahirsiddiqui',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:siddiquishahir936@gmail.com',
      label: 'Email'
    }
  ]

  return (
    <footer className="py-8 glass border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <div className="text-2xl font-display font-bold mb-2">
              <span className="gradient-text">SAS</span>
            </div>
            <p className="text-gray-400 text-sm">
              © {currentYear} Shaheer Ahmed Siddiqui
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden md:block"
          >
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <Code size={16} className="text-primary" />
              Crafting Digital Experiences
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Made with love */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-6 pt-6 border-t border-gray-800"
        >
          <p className="text-gray-500 text-xs flex items-center justify-center gap-2">
            Made with <Heart size={14} className="text-red-500" /> using React, 
            Three.js, GSAP & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
