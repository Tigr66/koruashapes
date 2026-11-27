import { appRoutes } from "@/routes/app-routes";

export const lessonLinks = [
    ["Group lessons", appRoutes.GROUP],
    ["Private lessons", appRoutes.PRIVATE],
] as const;

export const serviceLinks = [
    ["Ski service", appRoutes.SERVICE],
    ["Our instructors", appRoutes.INSTRUCTORS],
] as const;

export const aboutLinks = [
    ["Our school", appRoutes.ABOUT],
    ["Contact", appRoutes.CONTACT],
    ["FAQ", appRoutes.FAQ],
] as const;
