import { Barlow, Barlow_Condensed } from "next/font/google";
import StyledComponentsRegistry from "./registry";

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Go Take Media",
    template: "%s · Go Take Media",
  },
  description:
    "Go Take Media is a full service creative production company based in Detroit, MI. A boutique creative agency and production studio focused on culture first storytelling.",
  icons: { icon: "/images/logo.webp" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
