import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata = {
  title: "Tiny Library",
  description: "Solo project built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col px-3">
        <NavBar />
        {children}
      </body>
    </html>
  );
}
