/*
 * categories.ts
 * Task categories with colour, icon and text colour (design standards Section 2).
 * Every chip shows the icon and the label, never colour alone.
 */
import {
  BriefcaseIcon,
  DotsThreeIcon,
  GraduationCapIcon,
  HeartIcon,
  UserIcon,
  type Icon,
} from "phosphor-react-native";
import { brand } from "./colors";

export type Category = "school" | "work" | "personal" | "health" | "other";

export const categories: Record<Category, { label: string; fill: string; text: string; Icon: Icon }> = {
  school: { label: "School", fill: brand.grape, text: brand.white, Icon: GraduationCapIcon },
  work: { label: "Work", fill: brand.bubblegum, text: brand.ink, Icon: BriefcaseIcon },
  personal: { label: "Personal", fill: brand.aqua, text: brand.ink, Icon: UserIcon },
  health: { label: "Health", fill: brand.mint, text: brand.ink, Icon: HeartIcon },
  other: { label: "Other", fill: brand.tangerine, text: brand.ink, Icon: DotsThreeIcon },
};

export const categoryList = Object.keys(categories) as Category[];
