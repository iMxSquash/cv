import { type Locale, localePath } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { Constants } from "@/lib/database.types";
import { groupByCategory } from "./categories";
import {
  formatLongDate,
  formatMonthPeriod,
  formatMonthYear,
  formatYearPeriod,
  splitBulletLines,
} from "./format";
import { PORTFOLIO_URL } from "@/lib/site";
import { buildDescription, stripKeywords } from "./seo";
import { getSiteSkills } from "./skills";
import type { Cv } from "./types";

/** A titled list, or nothing at all when it is empty. */
function optionalSection(title: string, items: string[]): string[] {
  return items.length > 0 ? [`## ${title}`, "", ...items, ""] : [];
}

/**
 * `/llms.txt` (llmstxt.org): the whole resume as plain Markdown, so answer
 * engines that never run JavaScript can quote it with its source and date.
 */
export function buildLlmsTxt(cv: Cv, siteUrl: string, locale: Locale): string {
  const { profile } = cv;
  const t = getMessages(locale);
  const skillsByCategory = groupByCategory(
    Constants.public.Enums.cv_skill_category,
    getSiteSkills(cv.skills),
  ).map(
    ({ category, items }) =>
      `- ${t.skills.categories[category]}${t.llms.colon}${items.map((skill) => skill.label).join(", ")}`,
  );
  // Same selection as the page: a project without a category is only printed.
  const siteProjects = cv.projects.filter((project) => project.category !== null);
  const lines = [
    `# ${profile.full_name}`,
    "",
    `> ${profile.headline}. ${buildDescription(profile)}`,
    "",
    t.llms.onlineCv(
      `${siteUrl}${localePath(locale, "/")}`,
      formatLongDate(profile.updated_at, locale),
    ),
    "",
    `## ${t.llms.about}`,
    "",
    stripKeywords(profile.about),
    "",
    `## ${t.llms.experiences}`,
    "",
    ...cv.experiences.map((job) => {
      const summary = `- ${job.role}, ${job.company} (${formatMonthPeriod(job.start_date, job.end_date, locale)}${job.location ? `, ${job.location}` : ""})`;
      return job.description ? `${summary}: ${stripKeywords(job.description)}` : summary;
    }),
    "",
    ...optionalSection(
      t.projects.title,
      siteProjects.map((project) => {
        const name = project.url ? `[${project.name}](${project.url})` : project.name;
        const description = splitBulletLines(project.description).join(". ");
        return description ? `- ${name}: ${description}` : `- ${name}`;
      }),
    ),
    `## ${t.llms.education}`,
    "",
    ...cv.education.map(
      (entry) =>
        `- ${entry.degree}, ${entry.school}${entry.city ? ` (${entry.city})` : ""}, ${formatYearPeriod(entry.start_year, entry.end_year)}`,
    ),
    "",
    ...optionalSection(
      t.certifications.title,
      cv.certifications.map(
        (certification) =>
          `- [${certification.name}](${certification.url}), ${certification.issuer} (${formatMonthYear(certification.issued_on, locale)})`,
      ),
    ),
    `## ${t.llms.skills}`,
    "",
    ...skillsByCategory,
    `- ${t.llms.tools}${t.llms.colon}${cv.tools.map((tool) => tool.name).join(", ")}`,
    "",
    `## ${t.llms.languages}`,
    "",
    ...cv.languages.map((language) => `- ${language.name}${t.llms.colon}${language.level}`),
    "",
    `## ${t.llms.contact}`,
    "",
    `- ${t.llms.email}${t.llms.colon}${profile.email}`,
    ...(profile.location ? [`- ${t.llms.location}${t.llms.colon}${profile.location}`] : []),
    `- [${t.footer.portfolio}](${PORTFOLIO_URL})`,
    ...cv.links.map((link) => `- [${t.linkPlatforms[link.platform]}](${link.url})`),
    "",
  ];
  return lines.join("\n");
}
