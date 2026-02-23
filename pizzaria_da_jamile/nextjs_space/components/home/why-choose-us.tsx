'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Flame, Clock, Heart, ChefHat } from 'lucide-react'
import Image from 'next/image'

const features = [
  {
    icon: Flame,
    title: 'Forno a Lenha',
    description: 'Pizzas assadas em forno tradicional a lenha para aquele sabor autêntico e irresistível',
  },
  {
    icon: ChefHat,
    title: 'Ingredientes Premium',
    description: 'Selecionamos apenas os melhores ingredientes frescos e de alta qualidade',
  },
  {
    icon: Clock,
    title: 'Massa Artesanal',
    description: 'Massa de fermentação natural preparada diariamente com 24h de descanso',
  },
  {
    icon: Heart,
    title: 'Feito com Amor',
    description: 'Cada pizza é preparada com dedicação e carinho pela nossa equipe',
  },
]

export default function WhyChooseUs() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/29626982/pexels-photo-29626982/free-photo-of-close-up-of-rustic-wood-fired-pizza-oven-flames.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                alt="Forno a lenha tradicional da Pizzaria da Jamile"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Elemento decorativo */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full -z-10" />
          </motion.div>

          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4">
                Por Que Escolher a <span className="text-primary">Pizzaria da Jamile</span>?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Tradição, qualidade e sabor em cada fatia
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
