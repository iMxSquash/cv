import {
  IconBrandAdobe,
  IconBrandFigma,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandSupabase,
  IconBrandVercel,
  IconBrandVscode,
  IconBriefcase,
  IconCar,
  IconCode,
  IconDownload,
  IconExternalLink,
  IconHome,
  IconLink,
  IconMail,
  IconMapPin,
  IconPalette,
  IconPhone,
  IconPrinter,
  IconSchool,
  IconTrain,
  IconUser,
  IconUsers,
  IconWorld,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import { CLAUDE_PATH, FREECODECAMP_PATH } from "./brandPaths";

interface IconProps {
  className?: string;
  stroke?: number;
}

/** Brand glyphs are filled: `stroke` is ignored. */
function brandIcon(path: string) {
  return function BrandIcon({ className }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        fillRule="evenodd"
        className={className}
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    );
  };
}

// Keys stored in Supabase (`icon_key`, `platform`, skill `category`) plus interface icons. The admin
// picks from these keys: icons are never uploaded (no stored SVG).
const ICONS = {
  adobe: IconBrandAdobe,
  briefcase: IconBriefcase,
  car: IconCar,
  claude: brandIcon(CLAUDE_PATH),
  design: IconPalette,
  development: IconCode,
  download: IconDownload,
  external: IconExternalLink,
  figma: IconBrandFigma,
  freecodecamp: brandIcon(FREECODECAMP_PATH),
  github: IconBrandGithub,
  home: IconHome,
  linkedin: IconBrandLinkedin,
  location: IconMapPin,
  mail: IconMail,
  metro: IconTrain,
  phone: IconPhone,
  printer: IconPrinter,
  school: IconSchool,
  soft: IconUsers,
  supabase: IconBrandSupabase,
  user: IconUser,
  vercel: IconBrandVercel,
  vscode: IconBrandVscode,
  website: IconWorld,
} satisfies Record<string, ComponentType<IconProps>>;

export type IconKey = keyof typeof ICONS;

export const ICON_KEYS = Object.keys(ICONS) as [IconKey, ...IconKey[]];

function isIconKey(name: string): name is IconKey {
  return Object.hasOwn(ICONS, name);
}

interface CvIconProps {
  name: string;
  className?: string;
}

/** Decorative icon: the text next to it always carries the meaning. */
export function CvIcon({ name, className = "size-5" }: CvIconProps) {
  const Component = isIconKey(name) ? ICONS[name] : IconLink;
  return <Component aria-hidden="true" className={className} stroke={1.75} />;
}
