import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import PublicLayout from "../../components/layout/PublicLayout";
import AdminLayout from "../../components/layout/AdminLayout";

import AnimatedPage from "../../components/ui/AnimatedPage";

import HomePage from "../../features/home/pages/HomePage";
import AboutPage from "../../features/about/pages/AboutPage";
import PlacesPage from "../../features/places/pages/PlacesPage";
import AttractionsPage from "../../features/attractions/pages/AttractionsPage";
import AttractionDetailsPage from "../../features/attractions/pages/AttractionDetailsPage";
import EventsPage from "../../features/events/pages/EventsPage";
import VisitorGuidePage from "../../features/visitor-guide/pages/VisitorGuidePage";

import AdminLoginPage from "../../features/admin/auth/AdminLoginPage";
import AdminDashboardPage from "../../features/admin/dashboard/AdminDashboardPage";
import MapsPage from "../../features/maps/pages/MapsPage";

// Automatically scroll to the top whenever the route changes.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function AppRouter() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={
              <AnimatedPage>
                <HomePage />
              </AnimatedPage>
            }
          />

          <Route
            path="/about"
            element={
              <AnimatedPage>
                <AboutPage />
              </AnimatedPage>
            }
          />

          <Route
            path="/places"
            element={
              <AnimatedPage>
                <PlacesPage />
              </AnimatedPage>
            }
          />

          <Route
            path="/attractions"
            element={
              <AnimatedPage>
                <AttractionsPage />
              </AnimatedPage>
            }
          />

          <Route
            path="/attractions/:slug"
            element={
              <AnimatedPage>
                <AttractionDetailsPage />
              </AnimatedPage>
            }
          />

          <Route
            path="/maps"
            element={
              <AnimatedPage>
                <MapsPage />
              </AnimatedPage>
            }
          />
          
          <Route
            path="/events"
            element={
              <AnimatedPage>
                <EventsPage />
              </AnimatedPage>
            }
          />

          <Route
            path="/visitor-guide"
            element={
              <AnimatedPage>
                <VisitorGuidePage />
              </AnimatedPage>
            }
          />
        </Route>

        <Route
          path="/admin/login"
          element={
            <AnimatedPage>
              <AdminLoginPage />
            </AnimatedPage>
          }
        />

        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={
              <AnimatedPage>
                <AdminDashboardPage />
              </AnimatedPage>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default AppRouter;
