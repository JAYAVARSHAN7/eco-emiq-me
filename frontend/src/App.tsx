import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import PublicLayout from './layouts/PublicLayout';
import LandingPage from './pages/public/LandingPage';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRoute from './components/RoleRoute';
import AccessibilityWidget from './components/AccessibilityWidget';
import { dashboardRoutes } from './config/dashboardRoutes';

// Public Pages
const PricingPage = lazy(() => import('./pages/public/PricingPage'));
const HowItComparesPage = lazy(() => import('./pages/public/HowItComparesPage'));
const TrustPage = lazy(() => import('./pages/public/TrustPage'));

// Auth Pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));

// Generator Owner Pages
const GeneratorOwnerDashboard = lazy(() => import('./pages/generator-owner/Dashboard'));
const GeneratorControlPage = lazy(() => import('./pages/generator-owner/Control'));
const PerformancePage = lazy(() => import('./pages/generator-owner/Performance'));
const LogsPage = lazy(() => import('./pages/generator-owner/Logs'));

// Industry Owner Pages
const IndustryOwnerDashboard = lazy(() => import('./pages/industry-owner/Dashboard'));
const CompliancePage = lazy(() => import('./pages/industry-owner/Compliance'));
const AnomaliesPage = lazy(() => import('./pages/industry-owner/Anomalies'));
const OrganizationPage = lazy(() => import('./pages/industry-owner/Organization'));

// City Admin Pages
const CityAdminDashboard = lazy(() => import('./pages/city-admin/Dashboard'));
const WardAnalyticsPage = lazy(() => import('./pages/city-admin/WardAnalytics'));
const AlertsPage = lazy(() => import('./pages/city-admin/Alerts'));
const PolicyPage = lazy(() => import('./pages/city-admin/Policy'));
const PredictionsPage = lazy(() => import('./pages/city-admin/Predictions'));

// Shared Pages
const DevicesPage = lazy(() => import('./pages/shared/DevicesPage'));
const MaintenancePage = lazy(() => import('./pages/shared/MaintenancePage'));

function App() {
    return (
        <>
            <AccessibilityWidget />
            <Suspense
                fallback={
                    <p role="status" className="p-6 text-center text-gray-600 dark:text-gray-300">
                        Loading page…
                    </p>
                }
            >
                <Routes>
                    {/* Public marketing pages */}
                    <Route element={<PublicLayout />}>
                        <Route path="/home" element={<LandingPage />} />
                        <Route path="/pricing" element={<PricingPage />} />
                        <Route path="/how-it-compares" element={<HowItComparesPage />} />
                        <Route path="/trust" element={<TrustPage />} />
                    </Route>

                    {/* Auth — standalone layouts (match Login / Register UI) */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* Protected Routes */}
                    <Route
                        element={
                            <ProtectedRoute>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }
                    >
                        {/* Generator Owner Routes */}
                        <Route
                            path={`${dashboardRoutes.generator_owner}/*`}
                            element={
                                <RoleRoute allowedRoles={['generator_owner']}>
                                    <Routes>
                                        <Route path="/" element={<GeneratorOwnerDashboard />} />
                                        <Route path="/performance" element={<PerformancePage />} />
                                        <Route path="/maintenance" element={<MaintenancePage />} />
                                        <Route path="/control" element={<GeneratorControlPage />} />
                                        <Route path="/logs" element={<LogsPage />} />
                                    </Routes>
                                </RoleRoute>
                            }
                        />

                        {/* Industry Owner Routes */}
                        <Route
                            path={`${dashboardRoutes.industry_owner}/*`}
                            element={
                                <RoleRoute allowedRoles={['industry_owner']}>
                                    <Routes>
                                        <Route path="/" element={<IndustryOwnerDashboard />} />
                                        <Route path="/compliance" element={<CompliancePage />} />
                                        <Route path="/maintenance" element={<MaintenancePage />} />
                                        <Route path="/anomalies" element={<AnomaliesPage />} />
                                        <Route
                                            path="/organization"
                                            element={<OrganizationPage />}
                                        />
                                    </Routes>
                                </RoleRoute>
                            }
                        />

                        {/* City Admin Routes */}
                        <Route
                            path={`${dashboardRoutes.city_admin}/*`}
                            element={
                                <RoleRoute allowedRoles={['city_admin']}>
                                    <Routes>
                                        <Route path="/" element={<CityAdminDashboard />} />
                                        <Route path="/wards" element={<WardAnalyticsPage />} />
                                        <Route path="/devices" element={<DevicesPage />} />
                                        <Route path="/alerts" element={<AlertsPage />} />
                                        <Route path="/policy" element={<PolicyPage />} />
                                        <Route path="/predictions" element={<PredictionsPage />} />
                                    </Routes>
                                </RoleRoute>
                            }
                        />
                    </Route>

                    {/* Default Redirect */}
                    <Route path="/" element={<Navigate to="/home" replace />} />

                    {/* 404 */}
                    <Route
                        path="*"
                        element={
                            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                                <div className="text-center">
                                    <h1 className="text-6xl font-black text-gray-200 dark:text-gray-700">
                                        404
                                    </h1>
                                    <p className="text-xl font-semibold text-gray-600 dark:text-gray-400 mt-2">
                                        Page not found
                                    </p>
                                    <Link
                                        to="/"
                                        className="mt-4 inline-block text-primary-600 hover:underline"
                                    >
                                        Go to Dashboard
                                    </Link>
                                </div>
                            </div>
                        }
                    />
                </Routes>
            </Suspense>
        </>
    );
}

export default App;
