'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import PizzaCard from '@/components/pizza-card'

interface MenuSectionProps {
  title: string
  description: string
  pizzas: Array<{
    name: string
    description: string
    price: string
    image: string
    featured?: boolean
  }>
}

export default function MenuSection({ title, description, pizzas }: MenuSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-3">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground">
          {description}
        </p>
      </motion.div>

      {/* Grid de Pizzas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {pizzas?.map?.((pizza, index) => (
          <motion.div
            key={pizza?.name ?? index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <PizzaCard pizza={pizza} />
          </motion.div>
        )) ?? []}
      </div>
    </section>
  )
}
