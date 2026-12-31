import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; href?: string }[];
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="bg-[#0b0b0c] pb-20 pt-36 text-white md:pb-24 md:pt-44">
      <div className="container-editorial">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {breadcrumb.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
                {item.href ? (
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#eab308]">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <p className="eyebrow-dark">{eyebrow}</p>
        <h1 className="heading-display mt-3 max-w-4xl text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
