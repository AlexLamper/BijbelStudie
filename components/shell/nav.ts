import { tr } from "../../lib/i18n";
import { HAS_LIBRARY } from "../../lib/i18n/content";
import type { ElementType } from "react";
import {
  House,
  Users,
  GraduationCap,
  BookMarked,
  NotebookPen,
  Library,
  User,
  Settings,
  MessageSquare,
  Shield,
  Trophy,
} from "lucide-react";

/**
 * The app's navigation, once.
 *
 * Two things render it: the 208 px sidebar on the nine routes
 * (components/shell/Sidebar.tsx) and the 64 px collapsed rail in the lesson
 * flow (components/shell/LessonRail.tsx). The handoff is explicit that the
 * collapsed rail is "de gewone zijbalk, ingeklapt" with the same items in the
 * same order, so the order lives here and neither can drift from the other.
 */

export type NavItem = {
  title: string;
  url: string;
  icon: ElementType;
  /** Click-tracking id, registered in CLICK_TARGETS (lib/analyticsRoutes.ts). */
  trackId?: string;
  badge?: string;
  /** Sidebar only: the phone tab bar has room for five tabs and no more. */
  noTab?: boolean;
};

export const NAV_GROUPS: { label: string; items: NavItem[]; adminOnly?: boolean }[] = [
  {
    label: tr("components.shell.nav.studeren"),
    items: [
      { title: tr("components.shell.nav.dashboard"), url: "/dashboard", icon: House, trackId: "sidebar_dashboard" },
      { title: tr("components.shell.nav.lezen"), url: "/lezen", icon: BookMarked, trackId: "sidebar_lezen" },
      { title: tr("components.shell.nav.studie"), url: "/studies", icon: GraduationCap, trackId: "sidebar_studies" },
      { title: tr("components.shell.nav.notities"), url: "/notities", icon: NotebookPen, trackId: "sidebar_notities" },
      // "Bibliotheek" to the reader; the URL, the endpoint and the code stay
      // `bronnen`, because /bronnen/<werk> pages are indexed and the analytics
      // id is already in the dashboards. Same reasoning as `levensboom`.
      ...(HAS_LIBRARY ? [{ title: tr("components.shell.nav.bibliotheek"), url: "/bronnen", icon: Library, trackId: "sidebar_bronnen", noTab: true }] : []),
      { title: tr("components.shell.nav.ranglijst"), url: "/ranglijst", icon: Trophy, trackId: "sidebar_ranglijst", noTab: true },
      // The phone tab bar has room for five tabs and no more, so Vriendenkring
      // is sidebar-only there; the dashboard's "Bij je vrienden" block is the
      // way in on a phone.
      { title: tr("components.shell.nav.vriendenkring"), url: "/vriendenkring", icon: Users, noTab: true },
    ],
  },
  {
    label: tr("components.shell.nav.account"),
    items: [
      { title: tr("components.shell.nav.profiel"), url: "/profiel", icon: User, trackId: "sidebar_profiel" },
      { title: tr("components.shell.nav.instellingen"), url: "/instellingen", icon: Settings, trackId: "sidebar_instellingen" },
      { title: tr("components.shell.nav.feedback"), url: "/feedback", icon: MessageSquare, trackId: "sidebar_feedback" },
    ],
  },
  {
    label: tr("components.shell.nav.beheer"),
    adminOnly: true,
    items: [{ title: tr("components.shell.nav.beheer"), url: "/beheer", icon: Shield }],
  },
];

/** Which row lights up. `forced` overrides the URL when a caller knows better. */
export function isNavActive(pathname: string | null, url: string, forced?: string) {
  if (forced) return url === forced;
  if (!pathname) return false;
  return pathname === url || pathname.startsWith(url + "/");
}

