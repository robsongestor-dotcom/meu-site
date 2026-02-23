'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin } from 'lucide-react'

export default function MapSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-16 bg-gradient-to-b from-white to-orange-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-3">
            Como <span className="text-primary">Chegar</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Estamos localizados no coração da cidade
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[16/9] md:aspect-[21/9] bg-muted rounded-lg overflow-hidden shadow-xl"
        >
          {/* Placeholder do Mapa */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-heading font-bold text-xl text-foreground mb-2">
                  Pizzaria da Jamile
                </p>
                <p className="text-muted-foreground">
                  Rua das Pizzas, 123 - Centro<br />
                  Fortaleza - CE, 60000-000
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
