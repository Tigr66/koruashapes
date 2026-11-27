import type { LessonProgram } from "@/pages/Store/page-types";
import { appRoutes } from "@/routes/app-routes";
import { photos } from "@/pages/Store/photos";

export const lessonPrograms: LessonProgram[] = [
    {
        id: "first-turns", number: "01", title: "First turns", audience: "Adults & teens",
        level: "First day on skis", duration: "2 hours", price: "from ₸18,000",
        note: "Small groups · up to 6 people", image: photos.group.src, imageAlt: photos.group.alt, route: appRoutes.GROUP,
    },
    {
        id: "little-mountains", number: "02", title: "Little mountains", audience: "Children · 5–12",
        level: "All levels", duration: "2 hours", price: "from ₸16,000",
        note: "Patient coaching · playful progress", image: photos.detail.src, imageAlt: photos.detail.alt, route: appRoutes.GROUP,
    },
    {
        id: "find-your-line", number: "03", title: "Find your line", audience: "Adults",
        level: "Confident to advanced", duration: "2 hours", price: "from ₸45,000",
        note: "Private coaching · one to one", image: photos.private.src, imageAlt: photos.private.alt, route: appRoutes.PRIVATE,
    },
];
