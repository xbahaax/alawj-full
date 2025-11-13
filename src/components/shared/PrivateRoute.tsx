"use client";

import { redirect } from "next/navigation";
import { useSession } from "next-auth/react";
import Loader from "./Loader";

interface PrivateRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, allowedRoles }) => {
  const { data: session, status } = useSession();

  // Show loading spinner while checking authentication
  if (status === "loading") {
    return <Loader />;
  }

  // Redirect to login if user is not authenticated
  if (!session || !session.user) {
    redirect("/login");
  }

  // Check if user has required role
  if (allowedRoles && session.user.role && !allowedRoles.includes(session.user.role)) {
    redirect("/unauthorized");
  }

  return <>{children}</>;
};

export default PrivateRoute;
