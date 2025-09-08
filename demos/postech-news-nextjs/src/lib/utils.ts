import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/** Apenas para demo */
export function formatarDataDiaMesAno(ano: string, mes?: string, dia?: string): string {
  const meses = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ];

  let dataFormatada = ano;
  if (mes) {
    const mesNum = parseInt(mes);
    if (mesNum >= 1 && mesNum <= 12) {
      dataFormatada += ` de ${meses[mesNum - 1]}`;
    }
  }
  if (dia) {
    dataFormatada = `${parseInt(dia)} de ${dataFormatada}`;
  }

  return dataFormatada;
}

/** Apenas para demo */
export function validarData(ano: string, mes?: string, dia?: string): boolean {
  const anoNum = parseInt(ano);
  if (anoNum < 2020 || anoNum > 2030) return false;

  if (mes) {
    const mesNum = parseInt(mes);
    if (mesNum < 1 || mesNum > 12) return false;
  }

  if (dia) {
    const diaNum = parseInt(dia);
    if (diaNum < 1 || diaNum > 31) return false;
  }

  return true;
}

/** Apenas para demo */
export const gerarBreadcrumbComData = (dia: string, mes: string, ano: string) => {
  const breadcrumbs = [
    { nome: 'Início', url: '/' },
    { nome: 'Arquivo', url: '/arquivo' },
  ];

  breadcrumbs.push({
    nome: ano,
    url: `/arquivo/${ano}`,
  });

  if (mes) {
    const meses = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];
    const mesNome = meses[parseInt(mes) - 1];
    breadcrumbs.push({
      nome: mesNome,
      url: `/arquivo/${ano}/${mes}`,
    });
  }

  if (dia) {
    breadcrumbs.push({
      nome: `Dia ${parseInt(dia)}`,
      url: `/arquivo/${ano}/${mes}/${dia}`,
    });
  }

  return breadcrumbs;
};

/** Apenas para demo */
export function decodificarFiltro(filtro: string): string {
  return decodeURIComponent(filtro.replace(/\+/g, ' '));
}
