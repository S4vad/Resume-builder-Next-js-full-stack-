"use client";
import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { ClipLoader } from "react-spinners";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const protectedRoutes = ["/dashboard", "/resume"];
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  useEffect(() => {
    if (status === "loading") return; 

    if (pathname === "/" && session) {
      router.push("/dashboard");
      return;
    }

    if (isProtectedRoute && !session) {
      router.push("/");
      return;
    }
  }, [session, status, pathname, router, isProtectedRoute]);


  if (status === "loading" && isProtectedRoute) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader size={50} color="#3b82f6" />
      </div>
    );
  }

  // To prevent flash of content on homepage before redirect if authenticated.
  // Actually, we can just allow it to render or show loading if we want, but letting public paths render is better.

  return <>{children}</>;
};

export default AuthGuard;