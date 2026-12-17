import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title:"Митино О2 — объявления жителей", description:"Объявления, услуги и полезная информация для жителей ЖК Митино О2." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ru"><body>{children}</body></html>; }