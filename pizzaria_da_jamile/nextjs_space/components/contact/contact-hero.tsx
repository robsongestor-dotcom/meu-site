'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function ContactHero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-secondary to-accent py-24 overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          {/* Ícone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full"
          >
            <MessageCircle className="h-10 w-10 text-white" />
          </motion.div>

          {/* Título */}
          <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white">
            Entre em Contato
          </h1>

          {/* Subtítulo */}
          <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto">
            Estamos aqui para atender você. Envie sua mensagem ou venha nos visitar!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
