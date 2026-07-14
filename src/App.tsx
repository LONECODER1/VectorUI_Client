import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';

import { ErrorBoundary } from './components/ErrorBoundary';
import { SkeletonPage } from './components/SkeletonCard';

// Lazy loaded routes for performance optimization
const Home = lazy(() => import('./pages/Home'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ComponentGenerator = lazy(() => import('./pages/ComponentGenerator'));
const PricingPage = lazy(() => import('./pages/Pricingpage'));
const ComponentsPage = lazy(() => import('./pages/Componentspage'));
const MyComponentsPage = lazy(() => import('./pages/MyComponentsPage'));
const DocsPage = lazy(() => import('./pages/DocsPage'));

import {
  setAllComponents,
  setAllUsers,
  setUserData
} from './redux/userSlice';

export const ServerUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Dynamic Axios Interceptor for header token auth
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function App() {
  const dispatch = useDispatch();
  const userData = useSelector((state: any) => state.user.userData);

  const [authChecked, setAuthChecked] = useState(false);

  // ✅ Auth check (NON-BLOCKING)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${ServerUrl}/api/user/currentuser`,
          { withCredentials: true }
        );
        dispatch(setUserData(res.data));
      } catch (error) {
        dispatch(setUserData(null)); // guest user
      } finally {
        setAuthChecked(true);
      }
    };

    fetchUser();
  }, [dispatch]);

  // ✅ Fetch extra data ONLY if admin/user exists
  useEffect(() => {
    if (!userData) return;

    const fetchExtraData = async () => {
      try {
        const [usersRes, componentsRes] = await Promise.all([
          axios.get(`${ServerUrl}/api/user/all-users`, {
            withCredentials: true
          }),
          axios.get(`${ServerUrl}/api/component/all-components`, {
            withCredentials: true
          })
        ]);

        dispatch(setAllUsers(usersRes.data));
        dispatch(setAllComponents(componentsRes.data));

      } catch (error) {
        console.error("Extra API Error:", error);
      }
    };

    fetchExtraData();
  }, [userData, dispatch]);

  // ❌ REMOVE full screen loader
  // ✔️ Instead allow render immediately

  return (
    <>
      {/* Optional: small top loader */}
      {!authChecked && (
        <div className="fixed top-0 left-0 w-full h-1 bg-purple-500 animate-pulse z-50" />
      )}

      <ErrorBoundary>
        <Suspense fallback={<SkeletonPage />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/generate" element={<ComponentGenerator />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/component" element={<ComponentsPage />} />
            <Route path="/my-components" element={<MyComponentsPage />} />
            <Route path="/docs" element={<DocsPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

export default App;