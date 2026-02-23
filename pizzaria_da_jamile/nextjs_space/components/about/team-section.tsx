'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users } from 'lucide-react'

export default function TeamSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          {/* Ícone */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full">
            <Users className="h-10 w-10 text-primary" />
          </div>

          {/* Título */}
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-foreground">
            Nossa <span className="text-primary">Equipe</span>
          </h2>

          {/* Descrição */}
          <div className="space-y-4 text-muted-foreground leading-relaxed text-lg max-w-3xl mx-auto">
            <p>
              Por trás de cada pizza deliciosa, existe uma equipe apaixonada e comprometida. 
              Nossos pizzaiolos são verdadeiros artistas da massa, treinados nas melhores 
              técnicas italianas e sempre em busca da perfeição.
            </p>
            <p>
              Do atendimento à cozinha, cada membro da nossa equipe compartilha o mesmo 
              objetivo: proporcionar uma experiência inesquecível para você. Somos uma 
              família unida pelo amor à boa comida e à hospitalidade.
            </p>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2">
              <p className="font-heading font-bold text-4xl text-primary">15+</p>
              <p className="text-sm text-muted-foreground">Colaboradores dedicados</p>
            </div>
            <div className="space-y-2">
              <p className="font-heading font-bold text-4xl text-primary">8+</p>
              <p className="text-sm text-muted-foreground">Anos de experiência</p>
            </div>
            <div className="space-y-2">
              <p className="font-heading font-bold text-4xl text-primary">100%</p>
              <p className="text-sm text-muted-foreground">Comprometimento com qualidade</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
