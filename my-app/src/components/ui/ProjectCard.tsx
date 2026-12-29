import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import type { ProjectCardProps } from "@/types";

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group flex flex-col rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Project Image Preview */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full w-full cursor-pointer"
          aria-label={`Open ${project.title}`}
        >
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-gray-900">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gray-600 transition-colors"
          >
            {project.title}
            <ExternalLink className="h-4 w-4 shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
          </a>
        </h3>

        <p className="mt-1 text-sm text-gray-500">{project.period}</p>

        <p className="mt-2 text-sm text-gray-600 leading-relaxed">
          {project.description}
        </p>

        <ul className="mt-3 space-y-1.5 text-sm text-gray-600">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
              {item}
            </li>
          ))}
        </ul>

        {/* Tech Stack Badges */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech.name}
              className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600"
            >
              {tech.name}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          {project.links.map((link) =>
            link.label === "GitHub" ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-gray-800 transition-colors duration-200"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {link.label}
              </a>
            )
          )}
        </div>
      </div>
    </div>
  );
}
