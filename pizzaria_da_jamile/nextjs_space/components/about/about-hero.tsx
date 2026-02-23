'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-orange-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full"
          >
            <Heart className="h-10 w-10 text-primary" />
          </motion.div>

          {/* Título */}
          <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl text-foreground">
            Sobre <span className="text-primary">Nós</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Conheça a história por trás das pizzas que conquistam corações
          </p>
        </motion.div>
      </div>
    </section>
  )
}
