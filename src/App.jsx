import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useSearchParams } from "react-router";
import { AboutPage } from "./features/brand/AboutPage";
import { BlogPage } from "./features/brand/BlogPage";
import { FaqPage } from "./features/brand/FaqPage";
import { GlowHome } from "./features/brand/GlowHome";
import { PartnershipsPage } from "./features/brand/PartnershipsPage";
import { CookieBanner } from "./components/CookieBanner";
import { LegalPage } from "./pages/LegalPage";

/** "/" is the Spanish home page. An older address ending in ?lang=en still opens the English one. */
function SpanishOrLegacyEnglishHome() {
  const [searchParams] = useSearchParams();
  const locale = searchParams.get("lang") === "en" ? "en" : "es";
  return <GlowHome key={locale} locale={locale} />;
}

// The signup prototype is loaded on demand, so the home page bundle stays as it was.
const SignupPage = lazy(() => import("./features/signup/SignupPage").then((module) => ({ default: module.SignupPage })));

export function App() {
  return (
    <>
      <Routes>
      {/* The home page is the glow version (see src/features/brand/GlowHome.jsx). */}
      <Route path="/" element={<SpanishOrLegacyEnglishHome />} />
      <Route path="/en" element={<GlowHome key="en" locale="en" />} />
      {/* The same glow page under its own addresses, kept so older links still work. */}
      <Route path="/glow" element={<GlowHome key="es" locale="es" />} />
      <Route path="/en/glow" element={<GlowHome key="en" locale="en" />} />
      {/* Sobre nosotros / About us (same route for ES and EN, language from the ES/EN toggle). */}
      <Route path="/sobre-nosotros" element={<AboutPage />} />
      {/* Blog listing & reading page (/blog, /blog?lang=en, /blog?article=<slug>). */}
      <Route path="/blog" element={<BlogPage />} />
      {/* Preguntas frecuentes / FAQ. "#<question>" at the end opens that question (see src/content/faq.js). */}
      <Route path="/preguntas-frecuentes" element={<FaqPage key="es" locale="es" />} />
      <Route path="/en/faq" element={<FaqPage key="en" locale="en" />} />
      {/* Colaboraciones / Partnerships (i18n routes; linked from About Us and sitemap, not main nav). */}
      <Route path="/es/colaboraciones" element={<PartnershipsPage key="es" locale="es" />} />
      <Route path="/en/partnerships" element={<PartnershipsPage key="en" locale="en" />} />
      <Route path="/colaboraciones" element={<Navigate to="/es/colaboraciones" replace />} />
      <Route path="/partnerships" element={<Navigate to="/en/partnerships" replace />} />
      {/* Prototype only. Reachable by URL; nothing on the live site links to it. */}
      <Route
        path="/contratar"
        element={
          <Suspense fallback={null}>
            <SignupPage />
          </Suspense>
        }
      />
      <Route path="/es/privacidad" element={<LegalPage page="privacy" locale="es" />} />
      <Route path="/en/privacy" element={<LegalPage page="privacy" locale="en" />} />
      <Route path="/es/aviso-legal" element={<LegalPage page="notice" locale="es" />} />
      <Route path="/en/legal-notice" element={<LegalPage page="notice" locale="en" />} />
      <Route path="/privacidad" element={<Navigate to="/es/privacidad" replace />} />
      <Route path="/aviso-legal" element={<Navigate to="/es/aviso-legal" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CookieBanner />
    </>
  );
}
