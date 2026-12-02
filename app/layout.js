import "./globals.css";

export const metadata = {
  title: "Tiny Library",
  description: "Solo project built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
