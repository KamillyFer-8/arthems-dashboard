import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { useAppStore } from "./store/useAppStore";

const DashboardPage = lazy(() =>
  import("./pages/Dashboard/DashboardPage").then((module) => ({
    default: module.DashboardPage,
  })),
);
const LoginPage = lazy(() =>
  import("./pages/Login/LoginPage").then((module) => ({ default: module.LoginPage })),
);
const AccountPage = lazy(() =>
  import("./pages/Account/AccountPage").then((module) => ({ default: module.AccountPage })),
);
const PlansPage = lazy(() =>
  import("./pages/Plans/PlansPage").then((module) => ({ default: module.PlansPage })),
);
const HelpPage = lazy(() =>
  import("./pages/Help/HelpPage").then((module) => ({ default: module.HelpPage })),
);
const CheckoutPage = lazy(() =>
  import("./pages/Checkout/CheckoutPage").then((module) => ({
    default: module.CheckoutPage,
  })),
);
const ManagementPage = lazy(() =>
  import("./pages/Management/ManagementPage").then((module) => ({
    default: module.ManagementPage,
  })),
);
const SettingsPage = lazy(() =>
  import("./pages/Settings/SettingsPage").then((module) => ({
    default: module.SettingsPage,
  })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFound/NotFoundPage").then((module) => ({
    default: module.NotFoundPage,
  })),
);

function ProtectedLayout() {
  const user = useAppStore((state) => state.user);
  return user ? <AppLayout /> : <Navigate to="/login" replace />;
}
export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<AccountPage mode="register" />} />
        <Route path="/esqueci-senha" element={<AccountPage mode="forgot" />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/produtos" element={<ManagementPage type="products" />} />
          <Route path="/pedidos" element={<ManagementPage type="orders" />} />
          <Route path="/clientes" element={<ManagementPage type="customers" />} />
          <Route path="/estoque" element={<ManagementPage type="inventory" />} />
          <Route path="/cupons" element={<ManagementPage type="coupons" />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
          <Route path="/planos" element={<PlansPage />} />
          <Route path="/planos/contratar" element={<CheckoutPage />} />
          <Route path="/ajuda" element={<HelpPage />} />
          <Route path="/trocar-senha" element={<AccountPage mode="password" />} />
        </Route>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
