'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Link from 'next/link'

const contactDetails = [
  {
    icon: MapPin,
    title: 'Endereço',
    content: 'Rua das Pizzas, 123 - Centro',
    subContent: 'Fortaleza - CE, 60000-000',
    action: null,
  },
  {
    icon: Phone,
    title: 'Telefone',
    content: '(85) 99999-9999',
    subContent: 'WhatsApp disponível',
    action: 'tel:+558599999999',
  },
  {
    icon: Mail,
    title: 'E-mail',
    content: 'contato@pizzariadajamile.com',
    subContent: 'Respondemos em até 24h',
    action: 'mailto:contato@pizzariadajamile.com',
  },
  {
    icon: Clock,
    title: 'Horário de Funcionamento',
    content: 'Segunda a Domingo',
    subContent: '18:00 - 23:30',
    action: null,
  },
]

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-heading font-bold text-3xl text-foreground mb-2">
          Informações de Contato
        </h2>
        <p className="text-muted-foreground">
          Estamos sempre disponíveis para atendê-lo
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map((detail, index) => {
          const Icon = detail.icon
          const content = (
            <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 group">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                    {detail.title}
                  </h3>
                  <p className="text-primary font-medium">
                    {detail.content}
                  </p>
                  {detail.subContent && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {detail.subContent}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )

          return (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {detail.action ? (
                <Link href={detail.action} className="block">
                  {content}
                </Link>
              ) : (
                content
              )}
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
