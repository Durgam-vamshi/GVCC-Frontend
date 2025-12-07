import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminEnquiries from "./pages/AdminEnquiries";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/layout/Navbar";
import AdminNavbar from "./components/layout/AdminNavbar";
import Footer from "./components/layout/Footer";
import { AdminAuthProvider, useAdminAuth } from "./context/AdminAuthContext";
import { ProductProvider } from "./context/ProductContext";
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAdminAuth();
  return isLoggedIn ? children : <Navigate to="/admin/login" />;
}

export default function App() {
  return (
    <AdminAuthProvider>
      <ProductProvider>
        <Router>

          <Navbar />

          
          <AdminNavbarWrapper />

          <Routes>
      

<Route path="/" element={<Navigate to="/login" />} />

            <Route path="/products" element={<Home />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

    
            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin/enquiries"
              element={
                <ProtectedRoute>
                  <AdminEnquiries />
                </ProtectedRoute>
              }
            />
          </Routes>

          <FooterWrapper />

        </Router>
      </ProductProvider>
    </AdminAuthProvider>
  );
}




import { useLocation } from "react-router-dom";
function AdminNavbarWrapper() {
  const location = useLocation();

  const showAdminNavbar =
    location.pathname.startsWith("/admin") &&
    location.pathname !== "/admin/login";

  return showAdminNavbar ? <AdminNavbar /> : null;
}

function FooterWrapper() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(
    !!localStorage.getItem("token")
  );

  React.useEffect(() => {
    const checkToken = () => setIsLoggedIn(!!localStorage.getItem("token"));

    window.addEventListener("storage", checkToken);
    checkToken(); 
    return () => window.removeEventListener("storage", checkToken);
  }, []);
  if (!isLoggedIn) return null;
  return <Footer />;
}


