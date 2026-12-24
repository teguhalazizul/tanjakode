import { Check } from "lucide-react";
import { Browser, Phone } from "@/components/devices";
import type { Project } from "@/lib/types";

const LATAR = ["#2dd4bf", "#ffc53d", "#f783ac", "#74c0fc", "#ff9d76"];

function Stage({ project }: { project: Project }) {
  const shots = project.images.slice(0, 2);
  if (project.platform === "Android") {
    return (
      <div className="flex h-[380px] items-start justify-center gap-5 overflow-hidden px-6 pt-10 sm:h-[440px] lg:h-full">
        {shots.map((src, i) => (
          <Phone key={src} src={src} alt={`Tampilan ${project.title}, layar ${i + 1}`} className={`w-[46%] max-w-[230px] shrink-0 ${i ? "mt-14" : ""}`} />
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col justify-center gap-5 p-6 sm:p-9">
      {shots.map((src, i) => (
        <Browser key={src} src={src} alt={`Tampilan ${project.title}, layar ${i + 1}`} className={shots.length > 1 ? (i ? "ml-[8%] w-[92%] max-h-[230px]" : "w-[92%] max-h-[230px]") : ""} />
      ))}
    </div>
  );
}

export function ProjectCard({ project: p, index: i }: { project: Project; index: number }) {
  return (
    <article style={{ "--i": i } as React.CSSProperties} className="stack-card grid overflow-hidden rounded-lg border-[3px] border-navy bg-raised lg:h-[540px] lg:grid-cols-[1fr_1.25fr]">
      <div className="flex flex-col p-7 sm:p-10">
        <p className="text-sm font-medium text-teal">{p.platform}{p.client_label && ` untuk ${p.client_label.charAt(0).toLowerCase()}${p.client_label.slice(1)}`}</p>
        <h3 className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-3xl">{p.title}</h3>
        <p className="mt-4 leading-relaxed text-muted">{p.need}</p>
        <ul className="mt-6 space-y-2.5">
          {p.points.map((point) => (
            <li key={point} className="flex gap-3 leading-snug"><Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-teal" strokeWidth={2.5} />{point}</li>
          ))}
        </ul>
      </div>
      <div className="min-h-0 overflow-hidden border-t-[3px] border-navy lg:border-l-[3px] lg:border-t-0" style={{ background: LATAR[i % LATAR.length] }}><Stage project={p} /></div>
    </article>
  );
}
