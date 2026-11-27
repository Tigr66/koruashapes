import "@/styles/base.css";
import "@/styles/global.css";
import "@/styles/variables.css";
import "@/pages/Store/store-pages.css";
import StoreLayout from "@/layouts/StoreLayout/StoreLayout";
import { AboutPage } from "@/pages/Store/AboutPage";
import { ContactPage } from "@/pages/Store/ContactPage";
import { FAQPage } from "@/pages/Store/FAQPage";
import { GroupLessonsPage } from "@/pages/Store/GroupLessonsPage";
import { HomePage } from "@/pages/Store/HomePage";
import { InstructorsPage } from "@/pages/Store/InstructorsPage";
import { NotFoundPage } from "@/pages/Store/NotFoundPage";
import { PrivateLessonsPage } from "@/pages/Store/PrivateLessonsPage";
import { SkiServicePage } from "@/pages/Store/SkiServicePage";
import { appRoutes } from "@/routes/app-routes";
import { Route, Routes } from "react-router-dom";

const App = () => (
    <Routes>
        <Route path={appRoutes.HOME} element={<StoreLayout />}>
            <Route index element={<HomePage />} />
            <Route path={appRoutes.GROUP.slice(1)} element={<GroupLessonsPage />} />
            <Route path={appRoutes.PRIVATE.slice(1)} element={<PrivateLessonsPage />} />
            <Route path={appRoutes.SERVICE.slice(1)} element={<SkiServicePage />} />
            <Route path={appRoutes.INSTRUCTORS.slice(1)} element={<InstructorsPage />} />
            <Route path={appRoutes.ABOUT.slice(1)} element={<AboutPage />} />
            <Route path={appRoutes.CONTACT.slice(1)} element={<ContactPage />} />
            <Route path={appRoutes.FAQ.slice(1)} element={<FAQPage />} />
            <Route path={appRoutes.NOT_FOUND} element={<NotFoundPage />} />
        </Route>
    </Routes>
);

export default App;
