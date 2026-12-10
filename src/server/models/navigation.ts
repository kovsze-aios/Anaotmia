/**
 * Navigation view models.
 *
 * These are deliberately *lightweight projections* of the textbook data: they
 * carry only what navigation UI needs to render (ids, labels, icons) and never
 * the section content itself. Keeping them separate is what allows client
 * components to render navigation without pulling the multi-megabyte textbook
 * repositories into the browser bundle.
 */

import type { CkeFormula, CkeTopicStatus, CurriculumTier } from "./textbook";

/** A single selectable section inside a domain. */
export interface NavSection {
  id: string;
  title: string;
  ckeStatus?: CkeTopicStatus;
  tier?: CurriculumTier;
  formulas?: CkeFormula[];
  requirementCodes?: string[];
}

export interface NavSubchapter {
  id: string;
  title: string;
  shortTitle: string;
  icon?: string;
  sections: NavSection[];
}

/** A domain and its sections, stripped of all content blocks. */
export interface NavDomain {
  id: string;
  title: string;
  shortTitle: string;
  icon?: string;
  sections: NavSection[];
  subchapters?: NavSubchapter[];
}

/** A flat link rendered in the global drawer. */
export interface NavLink {
  href: string;
  label: string;
  badge?: string;
  formula?: CkeFormula;
}

/** Everything the global sidebar drawer needs to render. */
export interface SidebarNavigation {
  anatomy: NavLink[];
  physiology: NavLink[];
  biology: NavLink[];
  chemistry: NavLink[];
  physics?: NavLink[];
  mathematics?: NavLink[];
  biochemistry?: NavLink[];
  neurobiology?: NavLink[];
  pharmacology?: NavLink[];
  informatics?: NavLink[];
  maturaBiology: NavLink[];
  maturaChemistry: NavLink[];
}

