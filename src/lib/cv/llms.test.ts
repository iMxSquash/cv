import { describe, expect, it } from "vitest";

import { buildLlmsTxt } from "./llms";
import { localizeCv } from "./localize";
import type { Cv } from "./types";

const ROW = { id: "1", created_at: "2026-01-01T00:00:00Z", sort_order: 0, visible: true };

const cv: Cv = {
  profile: {
    id: 1,
    full_name: "Ada Lovelace",
    headline: "Full-Stack Developer",
    headline_en: null,
    about: "Je code en **TypeScript**.",
    about_en: "I code in **TypeScript**.",
    availability_title_en: null,
    availability_detail_en: null,
    email: "ada@example.dev",
    phone: null,
    location: "Paris, 75001",
    avatar_url: null,
    quote: null,
    quote_author: null,
    availability_title: null,
    availability_detail: null,
    is_available: false,
    updated_at: "2026-10-01T14:41:08Z",
  },
  experiences: [
    {
      ...ROW,
      role: "Développeuse",
      company: "Analytical Engines",
      start_date: "2025-09-01",
      end_date: null,
      location: "Paris",
      location_en: "Paris",
      role_en: "Developer",
      description: null,
      logo_url: null,
    },
  ],
  education: [
    {
      ...ROW,
      school: "Digital Campus",
      city: "Paris",
      degree: "Bachelor",
      degree_en: "Bachelor degree",
      details: null,
      details_en: null,
      start_year: 2023,
      end_year: 2026,
      logo_url: null,
    },
  ],
  projects: [
    {
      ...ROW,
      name: "Machine",
      name_en: null,
      category: "application",
      is_printed: false,
      description: "Une machine\nQui calcule",
      description_en: "A machine.",
      stack: ["Rust"],
      url: "https://machine.example.dev",
    },
    {
      ...ROW,
      id: "2",
      name: "Brouillon",
      name_en: null,
      category: null,
      is_printed: true,
      description: null,
      description_en: null,
      stack: [],
      url: null,
    },
  ],
  certifications: [
    {
      ...ROW,
      name: "AI Foundations",
      issuer_key: "openai",
      issuer: "OpenAI Academy",
      issued_on: "2026-12-19",
      expires_on: null,
      url: "https://verify.example.dev/1",
    },
  ],
  skills: [{ ...ROW, category: "development", label: "React", details: [], logo_url: null }],
  tools: [
    { ...ROW, name: "Figma", purpose: null, purpose_en: null, icon_key: "figma", logo_url: null },
  ],
  languages: [
    { ...ROW, name: "Anglais", name_en: "English", level: "B2", level_en: null, flag_code: "gb" },
  ],
  links: [{ ...ROW, platform: "github", label: "ada", url: "https://github.com/ada" }],
  mobility: [],
};

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt(cv, "https://cv.example.dev", "fr");

  it("opens with the name as title and the headline as summary", () => {
    expect(
      text.startsWith("# Ada Lovelace\n\n> Full-Stack Developer. Je code en TypeScript."),
    ).toBe(true);
  });

  it("states the source URL and the last update date", () => {
    expect(text).toContain("CV en ligne : https://cv.example.dev/ (mis à jour le 1 octobre 2026).");
  });

  it("lists every resume entry as plain text", () => {
    expect(text).toContain("- Développeuse, Analytical Engines (sept. 2025 – aujourd'hui, Paris)");
    expect(text).toContain("- Bachelor, Digital Campus (Paris), 2023 – 2026");
    expect(text).toContain("- Développement : React");
    expect(text).toContain("- Anglais : B2");
    expect(text).toContain("- [GitHub](https://github.com/ada)");
    expect(text).toContain("- [Portfolio](https://elwen.dev)");
  });

  it("lists the projects shown on the website and links them", () => {
    expect(text).toContain("- [Machine](https://machine.example.dev): Une machine. Qui calcule");
    expect(text).not.toContain("Brouillon");
  });

  it("links every certification to its verification page", () => {
    expect(text).toContain(
      "- [AI Foundations](https://verify.example.dev/1), OpenAI Academy (déc. 2026)",
    );
  });

  it("appends the description of an experience without its keyword markup", () => {
    const described = {
      ...cv,
      experiences: [{ ...cv.experiences[0], description: "Je conçois en **Angular**." }],
    };
    expect(buildLlmsTxt(described, "https://cv.example.dev", "fr")).toContain(
      "Paris): Je conçois en Angular.",
    );
  });

  it("skips a skill category without skills", () => {
    expect(text).not.toContain("- Design :");
  });
});

describe("buildLlmsTxt in English", () => {
  const text = buildLlmsTxt(localizeCv(cv, "en"), "https://cv.example.dev", "en");

  it("links the English page with an English update line", () => {
    expect(text).toContain("Online resume: https://cv.example.dev/en (updated on 1 October 2026).");
  });

  it("uses the translated entries, headings and English punctuation", () => {
    expect(text).toContain("## Experience");
    expect(text).toContain("- Developer, Analytical Engines (Sept 2025 – present, Paris)");
    expect(text).toContain("- Development: React");
    expect(text).toContain("- English: B2");
  });
});
