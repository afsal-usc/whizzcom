import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whizzcom Media Works — Marketing Spells for Cosmetic Clinics",
  description:
    "We're Whizzards — a team of digital marketers who only work with cosmetic clinics. Skin, hair, slimming, dental aesthetics. We turn your Instagram into a booking machine.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
