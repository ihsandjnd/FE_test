"use client"
import { Providers } from "./provider";
import "./globals.css";
import Layout from "component/layout";
import { usePathname } from "next/navigation";


export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname.startsWith("/login");

  return (
    <html lang="en">
      <body>
        <Providers>
          {isLoginPage ? (
            children
          ) : (
            <Layout>{children}</Layout>
          )}
        </Providers>
      </body>
    </html>
  );
}
