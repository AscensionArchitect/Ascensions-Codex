export const metadata = {
  title: "Ascension Architect — Awakening the World one Soul at a time",
  description:
    "Explore consciousness with free books and guides, The Doorways, and The Architect’s Circle, a free Discord community.",
  openGraph: {
    title: "Ascension Architect",
    description: "Awakening the World one Soul at a time.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#f4f1eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#f4f1eb" }}>
        {children}
      </body>
    </html>
  );
}
