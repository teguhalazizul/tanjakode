import Image from "next/image";

export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[2rem] border-[6px] border-[#060f1e] bg-[#060f1e] ${className}`}>
      <div className="relative aspect-[9/20] overflow-hidden rounded-[1.6rem] bg-white">
        <Image src={src} alt={alt} fill sizes="280px" quality={88} preload={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Browser({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-[#060f1e] bg-[#060f1e] ${className}`}>
      <div className="flex h-7 items-center gap-1.5 px-3" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-navy-line" />)}
      </div>
      <Image src={src} alt={alt} width={1600} height={1000} sizes="(min-width: 1024px) 620px, 92vw" quality={88} preload={priority} className="h-auto w-full bg-white" />
    </div>
  );
}
