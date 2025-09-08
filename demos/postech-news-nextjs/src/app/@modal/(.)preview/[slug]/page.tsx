import { Calendar, ExternalLink, User } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { RedirectLink } from '@/components/redirect-link';
import { Modal } from '@/components/ui/modal';
import { noticias } from '@/data/noticias';

import styles from './page.module.css';

interface ModalPreviewPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ModalPreviewPage({ params }: ModalPreviewPageProps) {
  const { slug } = await params;

  const noticia = noticias.find(n => n.slug === slug);

  if (!noticia) {
    notFound();
  }

  return (
    <Modal>
      <div className={styles['article-preview']}>
        <article>
          <header className={styles['article-preview__header']}>
            <div className={styles['article-preview__header-top']}>
              <span className={`${styles['article-preview__badge']} ${styles['article-preview__badge--category']}`}>
                {noticia.categoria}
              </span>

              <span className={`${styles['article-preview__badge']} ${styles['article-preview__badge--preview']}`}>
                📖 Preview
              </span>
            </div>

            <h1 className={styles['article-preview__title']}>{noticia.titulo}</h1>

            <p className={styles['article-preview__summary']}>{noticia.resumo}</p>

            <div className={styles['article-preview__metadata']}>
              <div className={styles['article-preview__metadata-item']}>
                <User className={styles['article-preview__metadata-icon']} />

                {noticia.autor}
              </div>

              <div className={styles['article-preview__metadata-item']}>
                <Calendar className={styles['article-preview__metadata-icon']} />

                {new Date(noticia.dataPublicacao).toLocaleDateString('pt-BR')}
              </div>
            </div>
          </header>

          <div className={styles['article-preview__image-container']}>
            <Image
              sizes="(max-width: 768px) 100vw, 800px"
              priority
              placeholder='blur'
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              src={noticia.imagemUrl}
              alt={noticia.titulo}
              width={800}
              height={400}
              className={styles['article-preview__image']}
            />
          </div>

          <div className={styles['article-preview__content']}>
            <div className={styles['article-preview__content-text']}>{noticia.conteudo.slice(0, 500)}...</div>

            <div className={styles['article-preview__footer']}>
              <div className={styles['article-preview__footer-content']}>
                <p className={styles['article-preview__preview-text']}>Este é apenas um preview da notícia.</p>

                <RedirectLink href={`/noticias/${noticia.slug}`} className={styles['article-preview__link']}>
                  Ler notícia completa
                  <ExternalLink className={styles['article-preview__link-icon']} />
                </RedirectLink>
              </div>
            </div>
          </div>
        </article>
      </div>
    </Modal>
  );
}
