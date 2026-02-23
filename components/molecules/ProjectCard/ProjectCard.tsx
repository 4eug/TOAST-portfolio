import NextImage from "next/image";

export interface ProjectCardProps {
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export function ProjectCard({
  title,
  description,
  href,
  imageSrc,
  imageAlt,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col gap-4 lg:gap-6">
      <a href={href} className="block">
        <div className="relative overflow-hidden rounded-[16px] border-[2.5px] border-border-primary bg-bg-secondary h-[250px] md:h-[450px] lg:h-[280px]">
          <NextImage
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 438px"
          />
        </div>
      </a>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-2xl leading-[1.429] text-text-primary">
            {title}
          </h3>
          <a
            href={href}
            className="inline-flex items-center gap-1 font-medium text-base leading-[1.5] text-text-secondary hover:opacity-80 transition-opacity"
          >
            <span>View</span>
            <img
              src="/icons/arrow-right.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </a>
        </div>
        <p className="font-medium text-xl leading-[1.429] text-text-tertiary">
          {description}
        </p>
      </div>
    </article>
  );
}
