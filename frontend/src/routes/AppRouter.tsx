import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import AuthCallbackPage from "../pages/AuthCallbackPage";
import HomePage from "../pages/HomePage";
import CollectionPage from "../pages/CollectionPage";
import JokemonDetailsPage from "../pages/JokemonDetailsPage";
import WishPage from "../pages/WishPage";
import BossesPage from "../pages/BossesPage";
import BossDetailsPage from "../pages/BossDetailsPage";
import ProfilePage from "../pages/ProfilePage";
import LoginPage from "../pages/LoginPage";
import SearchPage from "../pages/SearchPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Independent pages */}
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/auth/callback"
          element={<AuthCallbackPage />}
        />

        {/* Shared gameplay layout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />

          <Route
            path="collection"
            element={<CollectionPage />}
          />

          <Route
            path="collection/:id"
            element={<JokemonDetailsPage />}
          />

          <Route
            path="wish"
            element={<WishPage />}
          />

          <Route
            path="bosses"
            element={<BossesPage />}
          />

          <Route
            path="bosses/:id"
            element={<BossDetailsPage />}
          />

          <Route
            path="search"
            element={<SearchPage />}
          />

          <Route
            path="profile"
            element={<ProfilePage />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}