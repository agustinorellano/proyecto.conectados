import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from './Navbar';
import { CtaFooter } from './CtaFooter';
import { RollButton } from './RollButton';
import { Reveal } from './Reveal';
import { ScrollProgress } from './ScrollProgress';
import { NotFound } from './NotFound';
import { BlogCard, BlogCover } from './Blog';
import { POSTS, formatDate } from '../data/blog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function BlogIndexPage() {
  useDocumentMeta({
    title: 'Blog | Conectado.',
    description:
      'Ideas, guías y consejos sobre desarrollo web, marketing y gestión comercial para que tu negocio crezca.',
  });

  return (
    <div>
      <ScrollProgress />
      <Navbar />
      <header className="bg-gradient-to-br from-white via-[#F7F8FF] to-[#ECEFFF] pt-28 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal eager>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#3355FF] hover:text-[#2646E0] text-[13px] font-medium mb-8 transition-colors"
            >
              <ArrowLeft size={14} /> Volver al inicio
            </Link>
            <h1
              className="font-medium text-gray-900 leading-[1.08] tracking-[-0.03em] max-w-2xl"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
            >
              Ideas para que tu negocio <span className="text-[#3355FF]">crezca.</span>
            </h1>
            <p className="text-gray-600 text-[15px] sm:text-lg leading-relaxed max-w-lg mt-5">
              Guías y consejos sobre desarrollo web, marketing y gestión comercial. Sumamos artículos nuevos seguido.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="bg-white pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaFooter />
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);

  useDocumentMeta({
    title: post ? `${post.title} | Conectado.` : 'Artículo no encontrado | Conectado.',
    description: post ? post.excerpt : 'El artículo que buscás no existe o se movió de lugar.',
  });

  if (!post) return <NotFound />;
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div>
      <ScrollProgress />
      <Navbar />
      <article className="bg-white pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <Reveal eager>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[#3355FF] hover:text-[#2646E0] text-[13px] font-medium mb-8 transition-colors"
            >
              <ArrowLeft size={14} /> Volver al blog
            </Link>
            <p className="text-gray-600 text-[13px] mb-3">
              {post.category} · {formatDate(post.date)} · {post.readMin} min de lectura
            </p>
            <h1
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2rem, 4.6vw, 3.2rem)' }}
            >
              {post.title}
            </h1>
          </Reveal>

          <Reveal eager delay={100}>
            <BlogCover post={post} className="aspect-[16/8] rounded-2xl mt-8 sm:mt-10" />
          </Reveal>

          <div className="mt-10 sm:mt-12 flex flex-col gap-5">
            {post.body.map((b, i) => {
              if (b.type === 'h')
                return (
                  <h2 key={i} className="text-gray-900 text-[22px] sm:text-2xl font-semibold tracking-[-0.01em] mt-4">
                    {b.text}
                  </h2>
                );
              if (b.type === 'li')
                return (
                  <ul key={i} className="flex flex-col gap-3 list-disc pl-5 marker:text-[#3355FF]">
                    {b.items.map((it) => (
                      <li key={it} className="text-gray-700 text-[16px] sm:text-[17px] leading-relaxed pl-1">
                        {it}
                      </li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} className="text-gray-700 text-[16px] sm:text-[17px] leading-relaxed">
                  {b.text}
                </p>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#0B1230] p-6 sm:p-8 text-center">
            <h2 className="text-white text-xl sm:text-2xl font-medium tracking-[-0.01em] mb-2">
              ¿Tenés una idea en mente?
            </h2>
            <p className="text-white/65 text-[14.5px] mb-6">La primera charla es sin compromiso.</p>
            <div className="flex justify-center">
              <RollButton
                text="Agendar una llamada"
                href="https://cal.com/contacto-conectados-hjslxl/30min"
                variant="accent"
                size="lg"
                calLink="contacto-conectados-hjslxl/30min"
              />
            </div>
          </div>
        </div>

        {more.length > 0 && (
          <div className="max-w-[1100px] mx-auto px-5 sm:px-8 mt-16 sm:mt-20">
            <h2 className="text-gray-900 text-xl sm:text-2xl font-medium tracking-[-0.01em] mb-6">Seguí leyendo</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {more.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}
      </article>
      <CtaFooter />
    </div>
  );
}
