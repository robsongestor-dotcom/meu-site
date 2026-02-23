'use client'

import Link from 'next/link'
import { Pizza, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <Pizza className="h-8 w-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-heading font-bold text-xl">Pizzaria da Jamile</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Pizzas artesanais feitas com amor e os melhores ingredientes. 
              Tradição italiana com toque brasileiro.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/cardapio" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Cardápio Completo
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Nossa História
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Entre em Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Rua das Pizzas, 123 - Centro</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">(85) 99999-9999</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">contato@pizzariadajamile.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Pizzaria da Jamile. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
