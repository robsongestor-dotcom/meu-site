'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Phone, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function CallToAction() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary via-secondary to-accent relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          {/* Título */}
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight">
            Pronto para Saborear a Melhor Pizza da Cidade?
          </h2>

          {/* Descrição */}
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Venha nos visitar ou entre em contato para fazer seu pedido. 
            Estamos ansiosos para servi-lo!
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="tel:+558599999999">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <Phone className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                (85) 99999-9999
              </Button>
            </Link>
            <Link href="/contato">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 group"
              >
                <MapPin className="mr-2 h-5 w-5 group-hover:bounce transition-transform" />
                Como Chegar
              </Button>
            </Link>
          </div>

          {/* Horário de Funcionamento */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-8 border-t border-white/20"
          >
            <p className="text-white/80 text-sm mb-2">Horário de Funcionamento</p>
            <p className="text-white font-semibold">
              Segunda a Domingo: 18:00 - 23:30
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
