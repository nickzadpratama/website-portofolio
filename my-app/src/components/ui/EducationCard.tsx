import type { EducationCardProps } from "@/types";

export function EducationCard({ education }: EducationCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5">
      <h3 className="font-semibold text-gray-900">{education.institution}</h3>
      <p className="mt-1 text-sm text-gray-700">{education.program}</p>
      <p className="mt-1 text-sm text-gray-500">{education.period}</p>
      {education.focus && (
        <p className="mt-3 text-sm text-gray-600">Focus: {education.focus}</p>
      )}
      {education.transcriptUrl && (
        <a
          href={education.transcriptUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm font-medium text-gray-700 underline underline-offset-2 transition-colors duration-200 hover:text-gray-900"
        >
          Transcript Link
        </a>
      )}
    </div>
  );
}
