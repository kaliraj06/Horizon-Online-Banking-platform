'use client';

import Link from "next/link";
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet"
import Image from "next/image";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const MobileNav = ({ user }: MobileNavProps) => {
  const pathname = usePathname();
  return (
    
    <section className = "w-full max-w-66">
      <Sheet>
        <SheetTrigger>
          <Image src = "icons/hamburger.svg" width={30} height={30} alt = "menu" className= "cursor-pointer"/>
        </SheetTrigger>
        <SheetContent side = "left" className = "border-none bg-white">
          <Link href="/" className="mb-12 cursor-pointer items-center gap-1 px-4">
            <Image src="/icons/logo.svg" alt="logo" width={34} height={34}  />
            <h1 className = "text-26 font-ibm-plex-serif font-bold text-black">Horizon</h1>
          </Link>
          <div>
            <SheetClose asChild>
              <nav className = ""></nav>
             </SheetClose>
          </div>
          {sidebarLinks.map((item) => {
            const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`)
            return (
              <SheetClose asChild key = {item.rout}>
                <Link href={item.route} key={item.label} className={cn('mobilenav-sheet_close w-full', { 'bg-bank-gradient': isActive })}>
                  
                    <Image src={item.imgURL} alt={item.label} fill className ={cn({"brightness-[3] invert-0" : isActive})} />
                 
                  <p className= {cn("sidebar-label" , {'text-White!':isActive})}> {item.label}</p>
                </Link>
              </SheetClose>
              
            );
          })}
        </SheetContent>
      </Sheet>
    </section>
  );
}
export default MobileNav