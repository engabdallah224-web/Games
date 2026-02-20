import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function RequireAdmin({ children }) {
  const [state, setState] = useState({ loading: true, ok: false });

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      const user = data?.session?.user;
      if (!user) return setState({ loading: false, ok: false });

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      setState({ loading: false, ok: profile?.role === "admin" });
    })();
  }, []);

  if (state.loading) return null;
  if (!state.ok) return <Navigate to="/admin-login" replace />;
  return children;
}