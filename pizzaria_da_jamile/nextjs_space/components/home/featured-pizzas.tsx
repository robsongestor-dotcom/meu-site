'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import PizzaCard from '@/components/pizza-card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const featuredPizzas = [
  {
    name: 'Margherita',
    description: 'Clássica pizza italiana com molho de tomate, mussarela fresca e manjericão',
    price: 'R$ 45,00',
    image: 'https://www.foodandwine.com/thmb/7BpSJWDh1s-2M2ooRPHoy07apq4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/mozzarella-pizza-margherita-FT-RECIPE0621-11fa41ceb1a5465d9036a23da87dd3d4.jpg',
    featured: true,
  },
  {
    name: 'Quatro Queijos',
    description: 'Combinação perfeita de mussarela, provolone, gorgonzola e parmesão',
    price: 'R$ 52,00',
    image: 'https://thecheeseatlas.com/wp-content/uploads/2022/04/Classic-Quattro-Formaggi-Pizza-1.jpg',
    featured: true,
  },
  {
    name: 'Frango com Catupiry',
    description: 'Frango desfiado temperado com o cremoso catupiry original',
    price: 'R$ 48,00',
    image: 'https://thumbs.dreamstime.com/z/chicken-pizza-catupiry-cheese-brazil-called-pizza-de-frango-com-catupiry-chicken-pizza-catupiry-cheese-277438397.jpg',
    featured: true,
  },
  {
    name: 'Pepperoni',
    description: 'Generosas fatias de pepperoni crocante sobre mussarela derretida',
    price: 'R$ 50,00',
    image: 'https://www.allrecipes.com/thmb/iXKYAl17eIEnvhLtb4WxM7wKqTc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/240376-homemade-pepperoni-pizza-Beauty-3x4-1-6ae54059c23348b3b9a703b6a3067a44.jpg',
    featured: true,
  },
]

export default function FeaturedPizzas() {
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
            Nossos <span className="text-primary">Destaques</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça as pizzas mais amadas pelos nossos clientes
          </p>
        </motion.div>

        {/* Grid de Pizzas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredPizzas.map((pizza, index) => (
            <motion.div
              key={pizza.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <PizzaCard pizza={pizza} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Link href="/cardapio">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Ver Cardápio Completo
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
