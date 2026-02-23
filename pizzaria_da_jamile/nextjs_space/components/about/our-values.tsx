'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Heart, Award, Users, Sparkles } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Paixão',
    description: 'Colocamos amor e dedicação em cada pizza que preparamos',
  },
  {
    icon: Award,
    title: 'Qualidade',
    description: 'Ingredientes premium e receitas tradicionais em todas as preparações',
  },
  {
    icon: Users,
    title: 'Família',
    description: 'Criamos um ambiente acolhedor onde todos se sentem em casa',
  },
  {
    icon: Sparkles,
    title: 'Inovação',
    description: 'Sempre buscando novos sabores sem perder nossa essência',
  },
]

export default function OurValues() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-orange-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Nossos <span className="text-primary">Valores</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Os pilares que guiam nosso trabalho todos os dias
          </p>
        </motion.div>

        {/* Grid de Valores */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
