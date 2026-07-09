import "./globals.css";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export const metadata = {
  title: "Movie Review",
  description: "Movie Review Community Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReactQueryProvider>
          <main className="app-container">
            {children}
          </main>
        </ReactQueryProvider>
      </body>
    </html>
  );
}