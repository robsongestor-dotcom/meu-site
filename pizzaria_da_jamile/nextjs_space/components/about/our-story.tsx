'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function OurStory() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-foreground">
              Nossa <span className="text-primary">História</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                A Pizzaria da Jamile nasceu do sonho de trazer sabor autêntico e acolhimento 
                para cada mesa. Fundada em 2015, nossa jornada começou com uma paixão pela 
                culinária italiana e o desejo de criar um espaço onde famílias e amigos 
                pudessem se reunir em torno de uma boa pizza.
              </p>
              <p>
                Inspirada nas receitas tradicionais da Itália e com um toque especial brasileiro, 
                Jamile dedicou-se a aperfeiçoar cada detalhe: desde a seleção criteriosa dos 
                ingredientes até o tempo exato de fermentação da massa. O resultado? Pizzas que 
                conquistam pelo sabor e pela textura inconfundível.
              </p>
              <p>
                Hoje, somos reconhecidos como uma das melhores pizzarias da cidade, mas nunca 
                perdemos nossa essência: fazer cada pizza com o mesmo carinho e dedicação do 
                primeiro dia, tratando cada cliente como parte da nossa família.
              </p>
            </div>
          </motion.div>

          {/* Imagem */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://thumbs.dreamstime.com/b/modern-pizza-restaurant-interior-wood-fired-brick-oven-hearth-glows-warm-cozy-wooden-tables-dark-chairs-ready-guests-407679456.jpg"
                alt="Interior aconchegante da Pizzaria da Jamile"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Elemento decorativo */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary/10 rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
