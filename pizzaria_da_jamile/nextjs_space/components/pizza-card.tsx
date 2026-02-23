'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useState } from 'react'

interface PizzaCardProps {
  pizza: {
    name: string
    description: string
    price: string
    image: string
    featured?: boolean
  }
}

export default function PizzaCard({ pizza }: PizzaCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Badge de Destaque */}
      {pizza?.featured && (
        <div className="absolute top-3 right-3 z-10 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          Destaque
        </div>
      )}

      {/* Botão de Favorito */}
      <button
        onClick={() => setIsFavorite(!isFavorite)}
        className="absolute top-3 left-3 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-300"
        aria-label="Adicionar aos favoritos"
      >
        <Heart
          className={`h-5 w-5 transition-colors duration-300 ${
            isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
          }`}
        />
      </button>

      {/* Imagem */}
      <div className="relative aspect-square bg-muted">
        <Image
          src={pizza?.image ?? ''}
          alt={`Pizza ${pizza?.name ?? 'pizza'}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>

      {/* Conteúdo */}
      <div className="p-5 space-y-3">
        {/* Nome */}
        <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
          {pizza?.name ?? 'Pizza'}
        </h3>

        {/* Descrição */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {pizza?.description ?? ''}
        </p>

        {/* Preço */}
        <div className="flex items-center justify-between pt-2">
          <span className="font-heading font-bold text-2xl text-primary">
            {pizza?.price ?? 'R$ 0,00'}
          </span>
          <span className="text-xs text-muted-foreground">
            Tamanho grande
          </span>
        </div>
      </div>
    </motion.div>
  )
}
