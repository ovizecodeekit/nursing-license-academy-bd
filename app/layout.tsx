import type {Metadata} from "next";
import "./globals.css";
import {Shell} from "@/components/shell";
export const metadata:Metadata={title:{default:"Nursing License Academy BD",template:"%s | Nursing License Academy BD"},description:"Free independent BSc Nursing licensing preparation for Bangladesh. English lessons with বাংলা explanations, practice and progress.",icons:{icon:"/icon.svg"},robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>}
