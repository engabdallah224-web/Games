import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function RequireAuth({ children }) {
  const [ok, setOk] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setOk(!!data.session));
  }, []);

  if (ok === null) return null;
  if (!ok) return <Navigate to="/login" replace />;
  return children;
}