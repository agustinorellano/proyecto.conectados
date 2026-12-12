import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { SERVICES, type ServiceId } from '../data/services';
import { POSTS, formatDate, type Post } from '../data/blog';

const COVER_GRADIENT: Record<ServiceId, string> = {
  web: 'linear-gradient(135deg, #1565FF 0%, #4A2BE8 100%)',
  marketing: 'linear-gradient(135deg, #4A2BE8 0%, #B21FE0 100%)',
  cms: 'linear-gradient(135deg, #1565FF 0%, #16BEF0 100%)',
  crm: 'linear-gradient(135deg, #0EA5E9 0%, #3355FF 60%, #4A2BE8 100%)',
};

/** Generated cover (no photo needed): brand gradient, big icon and category. */
export function BlogCover({ post, className = '' }: { post: Post; className?: string }) {
  const Icon = SERVICES.find((s) => s.id === post.serviceId)!.icon;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: COVER_GRADIENT[post.serviceId] }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{ backgroundImage: 'radial-gradient(#fff 1.2px, transparent 1.2px)', backgroundSize: '22px 22px' }}
      />
      <span className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10" />
      <span className="absolute -left-8 -bottom-12 w-40 h-40 rounded-full bg-white/10" />
      <Icon
        className="blog-cover-icon absolute right-6 bottom-5 text-white/90 transition-transform duration-500"
        size={64}
        strokeWidth={1.4}
      />
      <span className="absolute left-5 top-5 rounded-full bg-white/20 border border-white/30 text-white text-[12px] font-medium px-3 py-1">
        {post.category}
      </span>
    </div>
  );
}

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block h-full rounded-2xl bg-white border border-gray-200 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(11,18,48,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3355FF]"
    >
      <BlogCover post={post} className="aspect-[16/10] group-hover:[&_.blog-cover-icon]:scale-110 group-hover:[&_.blog-cover-icon]:-rotate-6" />
      <div className="p-5 sm:p-6">
        <p className="text-gray-600 text-[12.5px] mb-2.5">
          {formatDate(post.date)} · {post.readMin} min de lectura
        </p>
        <h3 className="text-gray-900 text-[18px] sm:text-xl font-semibold leading-snug tracking-[-0.01em]">{post.title}</h3>
        <p className="text-gray-600 text-[14px] leading-relaxed mt-2.5">{post.excerpt}</p>
        <span className="inline-flex items-center gap-2 mt-4 text-[#3355FF] text-[14px] font-semibold">
          Leer artículo
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** Home section: the three latest posts. */
export function BlogSection() {
  const latest = POSTS.slice(0, 3);
  return (
    <section id="blog" className="relative bg-white py-20 sm:py-28 lg:py-32 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#3355FF] tracking-wide mb-5">
              <span className="w-4 h-px bg-[#3355FF]" />
              BLOG
            </span>
            <h2
              className="font-medium text-gray-900 leading-[1.1] tracking-[-0.03em] max-w-xl"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}
            >
              Ideas para que tu negocio <span className="text-[#3355FF]">crezca.</span>
            </h2>
          </div>
          <Link
            to="/blog"
            className="group inline-flex items-center gap-3 text-gray-900 font-medium text-[15px]"
          >
            Ver todos los artículos
            <span className="w-8 h-8 rounded-full border border-gray-300 group-hover:border-gray-900 flex items-center justify-center transition-colors">
              <ArrowRight size={14} />
            </span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {latest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
