import "./globals.css";
import "./styles/about.css";
import "./styles/contact.css";
import "./styles/projects.css";
import "./styles/home.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Rinascimento Technology",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
