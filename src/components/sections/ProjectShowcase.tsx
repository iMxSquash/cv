import { CvIcon } from "@/components/icons/CvIcon";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { OrbAnchor } from "@/components/ui/OrbAnchor";
import { groupByCategory } from "@/lib/cv/categories";
import { splitBulletLines } from "@/lib/cv/format";
import type { Project } from "@/lib/cv/types";
import { Constants } from "@/lib/database.types";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

function ProjectItem({ project, locale }: { project: Project; locale: Locale }) {
  const lines = splitBulletLines(project.description);
  return (
    <li className="min-w-0">
      <h4 className="font-medium">
        {project.url ? (
          <ExternalLink
            href={project.url}
            locale={locale}
            className="inline-flex min-h-6 items-center gap-2 underline-offset-4 pointer-fine:hover:underline focus-visible:underline"
          >
            {project.name}
            <CvIcon name="external" className="size-4 shrink-0 text-text-muted" />
          </ExternalLink>
        ) : (
          project.name
        )}
      </h4>
      {lines.map((line, index) => (
        <p key={index} className="mt-2 text-text-muted">
          {line}
        </p>
      ))}
      {project.stack.length > 0 && (
        <p className="mt-2 text-caption text-accent">{project.stack.join(" · ")}</p>
      )}
    </li>
  );
}

interface ProjectShowcaseProps {
  projects: Project[];
  locale: Locale;
}

export function ProjectShowcase({ projects, locale }: ProjectShowcaseProps) {
  const groups = groupByCategory(Constants.public.Enums.cv_project_category, projects);
  if (groups.length === 0) return null;
  const t = getMessages(locale).projects;

  return (
    <>
      <h2 className="mt-20 title-section">
        {t.title}
        <OrbAnchor />
      </h2>
      <ul data-experience-cards className="mt-10 grid gap-4">
        {groups.map(({ category, items }) => (
          <Card
            key={category}
            as="li"
            className="grid gap-4 md:grid-cols-[11rem_1fr] md:gap-8 lg:grid-cols-[14rem_1fr]"
          >
            <h3 className="title-card text-accent">{t.categories[category]}</h3>
            <ul
              className={
                items.length > 1
                  ? "grid min-w-0 gap-6 md:grid-cols-2 md:gap-8"
                  : "grid min-w-0 gap-6"
              }
            >
              {items.map((project) => (
                <ProjectItem key={project.id} project={project} locale={locale} />
              ))}
            </ul>
          </Card>
        ))}
      </ul>
    </>
  );
}
