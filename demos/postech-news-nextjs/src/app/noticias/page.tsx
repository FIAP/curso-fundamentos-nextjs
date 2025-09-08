import { NoticiaCard } from '@/components/noticia-card';
import { noticias } from '@/data/noticias';

export default function NoticiasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {noticias.map(noticia => (
          <NoticiaCard key={noticia.id} noticia={noticia} />
        ))}
      </div>
    </div>
  );
}
