import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ShoppingCartCheckout from './pages/shopping-cart-checkout';
import UserAccountDashboard from './pages/user-account-dashboard';
import CakeCategoryBrowse from './pages/cake-category-browse';
import CustomCakeDesigner from './pages/3d-custom-cake-designer';
import InteractiveHomepage from './pages/3d-interactive-homepage';
import OrderTrackingHistory from './pages/order-tracking-history';
import About from './pages/about';
import Contact from './pages/contact';
import Login from './pages/login';
import Signup from './pages/signup';
import FooterLayout from './layouts/FooterLayout';
import { AuthProvider } from './utils/AuthContext';

const Routes = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Define your route here */}
            <Route element={<FooterLayout />}>
              <Route path="/" element={<InteractiveHomepage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/shopping-cart-checkout" element={<ShoppingCartCheckout />} />
              <Route path="/user-account-dashboard" element={<UserAccountDashboard />} />
              <Route path="/cake-category-browse" element={<CakeCategoryBrowse />} />
              <Route path="/3d-custom-cake-designer" element={<CustomCakeDesigner />} />
              <Route path="/3d-interactive-homepage" element={<InteractiveHomepage />} />
              <Route path="/order-tracking-history" element={<OrderTrackingHistory />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </RouterRoutes>
        </ErrorBoundary>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default Routes;
