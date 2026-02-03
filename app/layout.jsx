import "./globals.css";

export const metadata = {
  title: "Agentic AI Honeypot Challenge",
  description: "Challenge 2 - Agentic AI Honeypot System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
