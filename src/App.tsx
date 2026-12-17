import { Route, Routes } from "react-router";
import { LANGS, langPrefix } from "./lib/routes";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { CaseStudies } from "./pages/CaseStudies";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { Projects } from "./pages/Projects";
import { Skills } from "./pages/Skills";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

/** One identical route tree per language; the default language lives at the root. */
export default function App() {
  return (
    <Routes>
      {LANGS.map((lang) => (
        <Route key={lang} path={langPrefix(lang) || "/"} element={<Layout lang={lang} />}>
          <Route index element={<Home />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="projects" element={<Projects />} />
          <Route path="skills" element={<Skills />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      ))}
    </Routes>
  );
}
