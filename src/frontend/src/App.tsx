import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useSiteTheme } from "./hooks/useQueries";
import { AboutPage } from "./pages/AboutPage";
import { AccreditationPage } from "./pages/AccreditationPage";
import { AdminPage } from "./pages/AdminPage";
import { AdmissionPage } from "./pages/AdmissionPage";
import { ApplicationFormsPage } from "./pages/ApplicationFormsPage";
import { ContactPage } from "./pages/ContactPage";
import { DDUGKYPage } from "./pages/DDUGKYPage";
import { DiplomaCSPage } from "./pages/DiplomaCSPage";
import { DiplomaMechanicalPage } from "./pages/DiplomaMechanicalPage";
import { DiplomaVocationalPage } from "./pages/DiplomaVocationalPage";
import { GalleryPage } from "./pages/GalleryPage";
import { GoverningCouncilPage } from "./pages/GoverningCouncilPage";
import { HomePage } from "./pages/HomePage";
import { HostelPage } from "./pages/HostelPage";
import { InfrastructurePage } from "./pages/InfrastructurePage";
import { MapPage } from "./pages/MapPage";
import { ModulesOfFacilitiesPage } from "./pages/ModulesOfFacilitiesPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ObjectivePage } from "./pages/ObjectivePage";
import { PMKVYPage } from "./pages/PMKVYPage";
import { PlacementPage } from "./pages/PlacementPage";
import { ProgramsPage } from "./pages/ProgramsPage";
import { ProspectusPage } from "./pages/ProspectusPage";
import { ScholarshipPage } from "./pages/ScholarshipPage";
import { ShortTermCoursesPage } from "./pages/ShortTermCoursesPage";
import { SkillTrainingPage } from "./pages/SkillTrainingPage";
import { StudentsAffairsPage } from "./pages/StudentsAffairsPage";
import { TechnologyPage } from "./pages/TechnologyPage";
import { TendersPage } from "./pages/TendersPage";

const THEMES: Record<string, Record<string, string>> = {
  default: {},
  dark: {
    "--background": "0.15 0.01 240",
    "--foreground": "0.95 0.005 240",
    "--card": "0.2 0.01 240",
    "--card-foreground": "0.95 0.005 240",
    "--primary": "0.71 0.145 75",
    "--primary-foreground": "0.13 0.07 258",
    "--secondary": "0.25 0.01 240",
    "--secondary-foreground": "0.95 0.005 240",
    "--muted": "0.25 0.01 240",
    "--muted-foreground": "0.65 0.01 240",
    "--accent": "0.71 0.145 75",
    "--accent-foreground": "0.13 0.07 258",
    "--border": "0.3 0.01 240",
    "--input": "0.3 0.01 240",
    "--navy": "0.2 0.01 240",
    "--navy-dark": "0.15 0.01 240",
    "--navy-light": "0.25 0.01 240",
    "--gold": "0.71 0.145 75",
    "--nav-bg": "0.15 0.01 240",
    "--nav-bg-alt": "0.2 0.01 240",
  },
  ocean: {
    "--primary": "0.35 0.12 220",
    "--accent": "0.6 0.15 200",
    "--background": "0.97 0.006 215",
    "--foreground": "0.15 0.06 220",
    "--secondary": "0.92 0.01 215",
    "--border": "0.85 0.012 215",
    "--navy": "0.28 0.1 220",
    "--navy-dark": "0.2 0.1 220",
    "--navy-light": "0.35 0.1 220",
    "--gold": "0.65 0.12 200",
    "--nav-bg": "0.2 0.1 220",
    "--nav-bg-alt": "0.28 0.1 220",
  },
  forest: {
    "--primary": "0.3 0.1 145",
    "--accent": "0.55 0.14 130",
    "--background": "0.97 0.007 140",
    "--foreground": "0.15 0.05 140",
    "--secondary": "0.92 0.012 140",
    "--border": "0.85 0.015 140",
    "--navy": "0.25 0.08 145",
    "--navy-dark": "0.18 0.08 145",
    "--navy-light": "0.32 0.08 145",
    "--gold": "0.65 0.14 130",
    "--nav-bg": "0.18 0.08 145",
    "--nav-bg-alt": "0.25 0.08 145",
  },
  amber: {
    "--primary": "0.45 0.12 50",
    "--accent": "0.7 0.16 60",
    "--background": "0.98 0.008 70",
    "--foreground": "0.2 0.05 50",
    "--secondary": "0.94 0.012 65",
    "--border": "0.88 0.015 65",
    "--navy": "0.3 0.1 50",
    "--navy-dark": "0.22 0.1 50",
    "--navy-light": "0.38 0.1 50",
    "--gold": "0.7 0.16 60",
    "--nav-bg": "0.22 0.1 50",
    "--nav-bg-alt": "0.3 0.1 50",
  },
  purple: {
    "--primary": "0.35 0.15 290",
    "--accent": "0.6 0.18 300",
    "--background": "0.97 0.006 290",
    "--foreground": "0.15 0.06 290",
    "--secondary": "0.92 0.01 290",
    "--border": "0.86 0.012 290",
    "--navy": "0.28 0.12 290",
    "--navy-dark": "0.2 0.12 290",
    "--navy-light": "0.35 0.12 290",
    "--gold": "0.65 0.16 300",
    "--nav-bg": "0.2 0.12 290",
    "--nav-bg-alt": "0.28 0.12 290",
  },
  slate: {
    "--primary": "0.3 0.04 255",
    "--accent": "0.5 0.08 255",
    "--background": "0.97 0.004 255",
    "--foreground": "0.2 0.03 255",
    "--secondary": "0.93 0.006 255",
    "--border": "0.87 0.008 255",
    "--navy": "0.28 0.04 255",
    "--navy-dark": "0.2 0.04 255",
    "--navy-light": "0.35 0.04 255",
    "--gold": "0.6 0.1 255",
    "--nav-bg": "0.2 0.04 255",
    "--nav-bg-alt": "0.28 0.04 255",
  },
  red: {
    "--primary": "0.35 0.17 20",
    "--accent": "0.6 0.2 25",
    "--background": "0.97 0.007 20",
    "--foreground": "0.18 0.06 20",
    "--secondary": "0.93 0.012 20",
    "--border": "0.87 0.015 20",
    "--navy": "0.28 0.14 20",
    "--navy-dark": "0.2 0.14 20",
    "--navy-light": "0.35 0.14 20",
    "--gold": "0.65 0.2 25",
    "--nav-bg": "0.2 0.14 20",
    "--nav-bg-alt": "0.28 0.14 20",
  },
};

const ALL_THEME_VARS = [
  "--background",
  "--foreground",
  "--card",
  "--card-foreground",
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--muted",
  "--muted-foreground",
  "--accent",
  "--accent-foreground",
  "--border",
  "--input",
  "--navy",
  "--navy-dark",
  "--navy-light",
  "--gold",
  "--nav-bg",
  "--nav-bg-alt",
];

function ThemeApplier() {
  const { data: theme = "default" } = useSiteTheme();
  const prevVarsRef = useRef<string[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    // Clear previously applied vars
    for (const v of prevVarsRef.current) {
      root.style.removeProperty(v);
    }
    if (theme === "default") {
      prevVarsRef.current = [];
      return;
    }
    const vars = THEMES[theme] ?? {};
    const applied: string[] = [];
    for (const [key, value] of Object.entries(vars)) {
      root.style.setProperty(key, value);
      applied.push(key);
    }
    prevVarsRef.current = applied;
  }, [theme]);

  // Also clear all vars on unmount
  useEffect(() => {
    return () => {
      const root = document.documentElement;
      for (const v of ALL_THEME_VARS) {
        root.style.removeProperty(v);
      }
    };
  }, []);

  return null;
}

function ScrollToTop() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the trigger
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

const rootRoute = createRootRoute({
  component: () => (
    <>
      <ScrollToTop />
      <ThemeApplier />
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const governingCouncilRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about/governing-council",
  component: GoverningCouncilPage,
});
const objectiveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about/objective",
  component: ObjectivePage,
});
const modulesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about/modules-of-facilities",
  component: ModulesOfFacilitiesPage,
});
const infrastructureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about/infrastructure",
  component: InfrastructurePage,
});
const programsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs",
  component: ProgramsPage,
});
const diplomaMechanicalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/diploma-mechanical",
  component: DiplomaMechanicalPage,
});
const diplomaCSRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/diploma-cs",
  component: DiplomaCSPage,
});
const diplomaVocationalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/diploma-vocational",
  component: DiplomaVocationalPage,
});
const shortTermCoursesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/short-term-courses",
  component: ShortTermCoursesPage,
});
const pmkvyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/pmkvy",
  component: PMKVYPage,
});
const ddugkyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/ddugky",
  component: DDUGKYPage,
});
const skillTrainingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/skill-training",
  component: SkillTrainingPage,
});
const placementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs/placement",
  component: PlacementPage,
});
const tendersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/press-release/tenders",
  component: TendersPage,
});
const technologyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/technology",
  component: TechnologyPage,
});
const admissionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission",
  component: AdmissionPage,
});
const prospectusRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission/prospectus",
  component: ProspectusPage,
});
const applicationFormsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission/application-forms",
  component: ApplicationFormsPage,
});
const scholarshipRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission/scholarship",
  component: ScholarshipPage,
});
const hostelRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission/hostel",
  component: HostelPage,
});
const studentsAffairsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission/students-affairs",
  component: StudentsAffairsPage,
});
const mapRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admission/map",
  component: MapPage,
});
const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: NotificationsPage,
});
const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: GalleryPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const accreditationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/accreditation",
  component: AccreditationPage,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  aboutRoute,
  governingCouncilRoute,
  objectiveRoute,
  modulesRoute,
  infrastructureRoute,
  programsRoute,
  diplomaMechanicalRoute,
  diplomaCSRoute,
  diplomaVocationalRoute,
  shortTermCoursesRoute,
  pmkvyRoute,
  ddugkyRoute,
  skillTrainingRoute,
  placementRoute,
  tendersRoute,
  technologyRoute,
  admissionRoute,
  prospectusRoute,
  applicationFormsRoute,
  scholarshipRoute,
  hostelRoute,
  studentsAffairsRoute,
  mapRoute,
  notificationsRoute,
  galleryRoute,
  contactRoute,
  accreditationRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
