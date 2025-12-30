import { Open_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeContext";
import NavBar from "../components/NavBar";

const geistSans = Open_Sans({ subsets: ["latin"], weight: "400" });

export const metadata = {
  title: "Letter Manager",
  description: "Manage any type of letter that you send and improve it.",
  icons:{
    icon: "/icon.svg"
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geistSans.className}>
        <ThemeProvider>
          <NavBar>
        {children}
          </NavBar>
        </ThemeProvider>
      </body>
    </html>
  );
}
