import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import NotFound from "../pages/NotFound/NotFound";

const SECTION_ROUTES = [
  { path: "/dashboard", sectionId: "home" },
  { path: "/about", sectionId: "about" },
  { path: "/skills", sectionId: "skills" },
  { path: "/projects", sectionId: "projects" },
  { path: "/experience", sectionId: "experience" },
  { path: "/education", sectionId: "education" },
  { path: "/resume", sectionId: "resume" },
  { path: "/blog", sectionId: "blog" },
  { path: "/contact", sectionId: "contact" },
];

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {SECTION_ROUTES.map(({ path, sectionId }) => (
        <Route
          key={path}
          path={path}
          element={<Home initialSection={sectionId} />}
        />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
