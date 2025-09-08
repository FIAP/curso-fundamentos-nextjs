import { NextResponse } from 'next/server';

import { categorias, getNoticiasDestaque, noticias } from '@/data/noticias';

export async function GET() {
  try {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simula um atraso de 0.5 segundo

    const noticiasDestaque = getNoticiasDestaque();
    const noticiasRecentes = noticias.slice(0, 6);

    return NextResponse.json({
      success: true,
      data: {
        noticias,
        noticiasDestaque,
        noticiasRecentes,
        categorias,
      },
    });
  } catch (error) {
    console.error('Erro ao buscar notícias:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Erro ao buscar notícias',
      },
      { status: 500 }
    );
  }
}
