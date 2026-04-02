
import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import Layout from "../components/layout/Layout";
import ErrorBoundary from "../components/ErrorBoundary";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "DSA Tracker",
  description: "Track your DSA problems and progress",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ErrorBoundary>
          <Layout>
            {children}
          </Layout>
        </ErrorBoundary>
      </body>
    </html>
  );
}