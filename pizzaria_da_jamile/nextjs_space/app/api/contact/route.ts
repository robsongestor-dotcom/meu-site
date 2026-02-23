import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    // Validação básica
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' },
        { status: 400 }
      )
    }

    // Salva no banco de dados
    const contact = await prisma.contact.create({
      data: {
        name,
        email,
        phone: phone ?? '',
        message,
        status: 'pending',
      },
    })

    return NextResponse.json(
      { 
        message: 'Mensagem enviada com sucesso',
        id: contact?.id?.toString?.() ?? '',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Erro ao processar contato:', error)
    return NextResponse.json(
      { error: 'Erro ao processar sua solicitação' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
