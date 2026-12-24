import { z } from "zod";

import { ICON_KEYS } from "@/components/icons/CvIcon";
import { FLAG_CODES } from "@/components/icons/Flag";
import { Constants } from "@/lib/database.types";

/*
 * Server-side validation of the /admin forms. Every rule mirrors a constraint
 * of the `cv_*` tables (supabase/migrations), which stay the last line of
 * defense; length caps only exist here, to keep the layout sane.
 */

const SHORT_TEXT_MAX = 120;
const MEDIUM_TEXT_MAX = 300;
const LONG_TEXT_MAX = 2000;
const LIST_ITEMS_MAX = 10;
export const YEAR_MIN = 1990;
export const YEAR_MAX = 2100;

const REQUIRED = "Champ requis.";
const tooLong = (max: number) => `${max} caractères maximum.`;

const requiredText = (max = SHORT_TEXT_MAX) =>
  z.string({ error: REQUIRED }).trim().min(1, REQUIRED).max(max, tooLong(max));

/** Empty input means "not set": stored as null, never as an empty string. */
const optionalText = (max = SHORT_TEXT_MAX) =>
  z
    .string({ error: REQUIRED })
    .trim()
    .max(max, tooLong(max))
    .transform((value) => value || null);

/** English translation of a field: optional, and an empty one means "show the French text". */
const translatedText = (max = SHORT_TEXT_MAX) =>
  z.preprocess((value) => value ?? "", optionalText(max));

/** An unchecked checkbox is absent from the FormData. */
const checkbox = z.literal("on").optional().transform(Boolean);

// Same pattern as the CHECK constraint on `cv_profile.email`.
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/i;
const PHONE_PATTERN = /^\+?[0-9][0-9 .-]{5,19}$/;

const sqlDate = z.iso.date("Date invalide.");

const year = z.coerce
  .number({ error: "Année invalide." })
  .int("Année invalide.")
  .min(YEAR_MIN, `Année entre ${YEAR_MIN} et ${YEAR_MAX}.`)
  .max(YEAR_MAX, `Année entre ${YEAR_MIN} et ${YEAR_MAX}.`);

const emptyToUndefined = (value: unknown) => (value === "" ? undefined : value);

/** Same as `optionalText`, for any other schema: an empty input is stored as null. */
const emptyToNull = <T extends z.ZodType>(schema: T) =>
  z.preprocess(emptyToUndefined, schema.optional()).transform((value) => value ?? null);

const optionalSqlDate = emptyToNull(sqlDate);

// Same rule as the CHECK constraints on the `url` columns: https only.
const httpsUrl = z.url({ protocol: /^https$/, error: "Adresse https:// complète attendue." });
const requiredHttpsUrl = requiredText(MEDIUM_TEXT_MAX).pipe(httpsUrl);

export const profileSchema = z.object({
  full_name: requiredText(),
  headline: requiredText(),
  headline_en: translatedText(),
  quote: optionalText(MEDIUM_TEXT_MAX),
  quote_author: optionalText(),
  about: requiredText(LONG_TEXT_MAX),
  about_en: translatedText(LONG_TEXT_MAX),
  email: requiredText().regex(EMAIL_PATTERN, "Adresse e-mail invalide."),
  phone: optionalText().refine(
    (value) => value === null || PHONE_PATTERN.test(value),
    "Numéro invalide (chiffres, espaces, points, tirets, + initial).",
  ),
  location: optionalText(),
  availability_title: optionalText(),
  availability_title_en: translatedText(),
  availability_detail: optionalText(MEDIUM_TEXT_MAX),
  availability_detail_en: translatedText(MEDIUM_TEXT_MAX),
  is_available: checkbox,
});

export const experienceSchema = z
  .object({
    role: requiredText(),
    role_en: translatedText(),
    company: requiredText(),
    start_date: sqlDate,
    end_date: optionalSqlDate,
    location: optionalText(),
    location_en: translatedText(),
    description: optionalText(LONG_TEXT_MAX),
    visible: checkbox,
  })
  .refine((value) => value.end_date === null || value.end_date >= value.start_date, {
    path: ["end_date"],
    error: "La fin doit suivre le début.",
  });

export const educationSchema = z
  .object({
    school: requiredText(),
    city: optionalText(),
    degree: requiredText(),
    degree_en: translatedText(),
    details: optionalText(MEDIUM_TEXT_MAX),
    details_en: translatedText(MEDIUM_TEXT_MAX),
    start_year: emptyToNull(year),
    end_year: year,
    visible: checkbox,
  })
  .refine((value) => value.start_year === null || value.end_year >= value.start_year, {
    path: ["end_year"],
    error: "L'année de fin doit suivre l'année de début.",
  });

/** A comma-separated list typed in a single field, e.g. skill details or a project stack. */
const commaSeparatedList = z
  .string({ error: REQUIRED })
  .transform((value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  )
  .pipe(
    z
      .array(z.string().max(SHORT_TEXT_MAX, tooLong(SHORT_TEXT_MAX)))
      .max(LIST_ITEMS_MAX, `${LIST_ITEMS_MAX} éléments maximum.`),
  );

export const skillSchema = z.object({
  category: z.enum(Constants.public.Enums.cv_skill_category, { error: "Catégorie inconnue." }),
  label: requiredText(),
  details: commaSeparatedList,
  visible: checkbox,
});

export const projectSchema = z.object({
  name: requiredText(),
  name_en: translatedText(),
  category: emptyToNull(
    z.enum(Constants.public.Enums.cv_project_category, { error: "Catégorie inconnue." }),
  ),
  is_printed: checkbox,
  description: optionalText(LONG_TEXT_MAX),
  description_en: translatedText(LONG_TEXT_MAX),
  // Typed as a comma-separated list in a single field, like the skill details.
  stack: commaSeparatedList,
  url: emptyToNull(httpsUrl),
  visible: checkbox,
});

export const certificationSchema = z
  .object({
    name: requiredText(),
    issuer_key: z.enum(Constants.public.Enums.cv_certification_issuer, {
      error: "Logo inconnu.",
    }),
    issuer: requiredText(),
    issued_on: sqlDate,
    expires_on: optionalSqlDate,
    url: requiredHttpsUrl,
    visible: checkbox,
  })
  .refine((value) => value.expires_on === null || value.expires_on > value.issued_on, {
    path: ["expires_on"],
    error: "L'expiration doit suivre l'obtention.",
  });

export const toolSchema = z.object({
  name: requiredText(),
  purpose: optionalText(),
  purpose_en: translatedText(),
  icon_key: z.enum(ICON_KEYS, { error: "Icône inconnue." }),
  visible: checkbox,
});

export const languageSchema = z.object({
  name: requiredText(),
  name_en: translatedText(),
  level: requiredText(),
  level_en: translatedText(),
  flag_code: z.enum(FLAG_CODES, { error: "Drapeau inconnu." }),
  visible: checkbox,
});

export const linkSchema = z.object({
  platform: z.enum(Constants.public.Enums.cv_link_platform, { error: "Plateforme inconnue." }),
  label: requiredText(),
  url: requiredHttpsUrl,
  visible: checkbox,
});

export const mobilitySchema = z.object({
  label: requiredText(),
  label_en: translatedText(),
  detail: optionalText(),
  detail_en: translatedText(),
  icon_key: z.enum(ICON_KEYS, { error: "Icône inconnue." }),
  visible: checkbox,
});

export type FieldErrors = Partial<Record<string, string>>;

/** First message per field, keyed by field name, for `aria-describedby` error lines. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const fieldErrors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "");
    fieldErrors[field] ??= issue.message;
  }
  return fieldErrors;
}

/** Text entries of a submitted form; files never travel through Server Actions here. */
export function readFormValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [name, value] of formData) {
    if (typeof value === "string") values[name] = value;
  }
  return values;
}
