import { CvIcon } from "@/components/icons/CvIcon";
import { Badge } from "@/components/ui/Badge";
import { PinnedStage } from "@/components/scroll/PinnedStage";
import { AssetImage } from "@/components/ui/AssetImage";
import { Card } from "@/components/ui/Card";
import { OrbAnchor } from "@/components/ui/OrbAnchor";
import { MonthPeriod, YearPeriod } from "@/components/ui/Period";
import { formatYearPeriod, isOngoing } from "@/lib/cv/format";
import { buildTrajectory } from "@/lib/cv/trajectory";
import type { Certification, Education, Experience, Project } from "@/lib/cv/types";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { CertificationList } from "./CertificationList";
import { ExperienceMotion } from "./ExperienceMotion";
import { ProjectShowcase } from "./ProjectShowcase";

// With WebGL running, the orb itself stretches into these panels and draws them: the CSS ones step aside.
const VISUAL_CLASS =
  "gradient-panel absolute top-1/2 h-[45vmin] w-[clamp(2.5rem,12vmin,11rem)] -translate-y-1/2 rounded-[clamp(1rem,3vmin,2rem)] in-data-[webgl=ready]:invisible";

/**
 * Text cut into letters for the reveal. Words stay unbreakable units so lines
 * wrap between words; the parent is aria-hidden, so no screen reader alternative is needed.
 */
function Letters({ text }: { text: string }) {
  return text.split(" ").map((word, wordIndex) => (
    <span key={wordIndex}>
      {wordIndex > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {Array.from(word).map((letter, letterIndex) => (
          <span key={letterIndex} data-letter className="inline-block">
            {letter}
          </span>
        ))}
      </span>
    </span>
  ));
}

/**
 * The journey told one step at a time, centered between two gradient panels.
 * It only restates the cards below, so it is decorative: hidden from assistive
 * technologies, and not rendered at all when nothing is pinned.
 */
function Trajectory({
  experiences,
  education,
  locale,
}: Pick<ExperienceSectionProps, "experiences" | "education" | "locale">) {
  const steps = buildTrajectory(experiences, education);
  const openEnd = getMessages(locale).openEnd;
  if (steps.length === 0) return null;
  return (
    <div aria-hidden="true" className="hidden pinned:block">
      <PinnedStage screens={9} mobileScreens={5.5} stageClassName="grid place-items-center px-6">
        <div data-trajectory-visual className={`${VISUAL_CLASS} left-[3vw]`} />
        <div
          data-trajectory-visual
          className={`${VISUAL_CLASS} right-[3vw] [--panel-angle:340deg]`}
        />
        {steps.map((step) => (
          <p
            key={step.label}
            data-trajectory-step
            className="col-start-1 row-start-1 max-w-[min(64vw,52rem)] overflow-clip py-[0.2em] text-center"
          >
            <span className="mb-4 block font-medium text-accent">
              <Letters
                text={
                  step.end === null
                    ? `${step.start} – ${openEnd}`
                    : formatYearPeriod(step.start, step.end)
                }
              />
            </span>
            <span className="block title-section text-balance">
              <Letters text={`${step.label}.`} />
            </span>
            <span className="mt-4 block text-text-muted">
              <Letters text={step.organizations.join(" · ")} />
            </span>
          </p>
        ))}
      </PinnedStage>
    </div>
  );
}

interface ExperienceSectionProps {
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  today: Date;
  locale: Locale;
}

export function ExperienceSection({
  experiences,
  education,
  projects,
  certifications,
  today,
  locale,
}: ExperienceSectionProps) {
  const t = getMessages(locale).experiences;
  return (
    <section id="experiences" aria-labelledby="experiences-title" data-theme="dark">
      <ExperienceMotion>
        <Trajectory experiences={experiences} education={education} locale={locale} />
        <div className="section-shell">
          <h2 id="experiences-title" className="title-section">
            {t.title}
            <OrbAnchor />
          </h2>
          <ol data-experience-cards className="mt-10 grid gap-4">
            {experiences.map((experience) => (
              <Card key={experience.id} as="li">
                <article className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-center gap-4">
                    {experience.logo_url && (
                      <AssetImage src={experience.logo_url} className="size-12 rounded-xl" />
                    )}
                    <div>
                      <h3 className="title-card">{experience.role}</h3>
                      <p className="mt-1 text-text-muted">{experience.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 md:items-end">
                    <p className="flex items-center gap-2 text-caption">
                      {isOngoing(experience.start_date, experience.end_date, today) && (
                        <Badge>{t.current}</Badge>
                      )}
                      <span>
                        <MonthPeriod
                          start={experience.start_date}
                          end={experience.end_date}
                          locale={locale}
                        />
                      </span>
                    </p>
                    {experience.location && (
                      <p className="flex items-center gap-1 text-caption text-text-muted">
                        <CvIcon name="location" className="size-4" />
                        {experience.location}
                      </p>
                    )}
                  </div>
                </article>
              </Card>
            ))}
          </ol>

          <ProjectShowcase projects={projects} locale={locale} />

          <h2 className="mt-20 title-section">
            {t.education}
            <OrbAnchor />
          </h2>
          <ol data-experience-cards className="mt-10 grid gap-4 md:grid-cols-2">
            {education.map((entry) => (
              <Card key={entry.id} as="li">
                <article>
                  <p className="flex items-center gap-3 text-caption text-text-muted">
                    {entry.logo_url && (
                      <AssetImage src={entry.logo_url} className="size-10 rounded-lg" />
                    )}
                    <span>
                      {entry.school}
                      {entry.city && `, ${entry.city}`}
                    </span>
                  </p>
                  <h3 className="mt-1 title-card">{entry.degree}</h3>
                  {entry.details && <p className="mt-2">{entry.details}</p>}
                  <p className="mt-2 text-caption text-text-muted">
                    <YearPeriod start={entry.start_year} end={entry.end_year} />
                  </p>
                </article>
              </Card>
            ))}
          </ol>

          <CertificationList certifications={certifications} locale={locale} />
        </div>
      </ExperienceMotion>
    </section>
  );
}
