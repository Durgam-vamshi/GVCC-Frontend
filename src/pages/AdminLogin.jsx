

import {useAdminAuth} from "../context/AdminAuthContext";
import { useNavigate } from "react-router-dom";

function AdminLogin({ token }) {
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!token) return;

    login(token); 
    navigate("/admin/enquiries"); 
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

export default AdminLogin;
