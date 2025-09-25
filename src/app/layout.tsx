import "./globals.css";
import { AuthProvider } from "../context/Authcontext";
import  React from "react";

export const metadata = {
  title: "My Firebase Next App",
  description: "Auth with Next.js, Firebase, and Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
   
        <AuthProvider children={undefined}>
          {children}
        </AuthProvider>
     
  );
}
