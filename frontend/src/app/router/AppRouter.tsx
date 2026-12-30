import { Navigate, Route, Routes } from "react-router-dom";

import PublicLayout from "../../components/layout/PublicLayout";
import AdminLayout from "../../components/layout/AdminLayout";

import AnimatedPage from "../../components/ui/AnimatedPage";

import HomePage from "../../features/home/pages/HomePage";
import AboutPage from "../../features/about/pages/AboutPage";
import PlacesPage from "../../features/places/pages/PlacesPage";
import AttractionsPage from "../../features/attractions/pages/AttractionsPage";
import EventsPage from "../../features/events/pages/EventsPage";
import VisitorGuidePage from "../../features/visitor-guide/pages/VisitorGuidePage";

import AdminLoginPage from "../../features/admin/auth/AdminLoginPage";
import AdminDashboardPage from "../../features/admin/dashboard/AdminDashboardPage";

function AppRouter() {
  return (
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
  );
}

export default AppRouter;
