import "./globals.css";
import { Inter } from "next/font/google";
import AuthProvider from "../app/providers/Session-provider";
import ReduxProvider from "@/components/ReduxProvider";
import SessionSync from "@/components/SessionSync";
import Navbar from "@/components/Nav";
import { Toaster } from "react-hot-toast";
import { Metadata } from "next";
import AuthGuard from "@/components/AuthGuard";

export const metadata: Metadata = {
  title: "ElevateCV",
  description: "This is my resume builder site",
  icons: {
    icon: "/logo.png",
  },
};
const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`px-2 sm:px-0 ${inter.className}`}>
        <AuthProvider>
          <ReduxProvider>
            <SessionSync />
            <Toaster position="top-center" reverseOrder={true} />
            <AuthGuard>
              <Navbar />
              {children}
            </AuthGuard>
          </ReduxProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
