import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedProps {
  children: ReactNode;
}

export default function Protected({ children }: ProtectedProps) {
  const session = localStorage.getItem("ticketapp_session");
  return session ? children : <Navigate to="/auth/login" />;
}
