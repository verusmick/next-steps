// 'use client'
// const temporalAsync = ()=>{
//   return new Promise((resolve)=>{
//       setTimeout(()=>{
//         console.log('zaz')
//         resolve(true)
//       }, 2000)
//   })
// }

import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";
import {ActiveLink} from '@/components'


const navItems = [
  { path: "/about", text: "About" },
  { path: "/pricing", text: "Pricing" },
  { path: "/contact", text: "Contact" },
];

export const Navbar = async () => {
  // console.log('tete')
  // await temporalAsync();
  return (
    <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">
      <Link href={"/"} className="flex items-center">
        <HomeIcon size={16} className="mr-2" />
        <span className="mr-2"> Home</span>
      </Link>

      <div className="flex flex-1"></div>
      {navItems.map((item, key) => (
        <ActiveLink key={key} path={item.path} text={item.text}/>
      ))}
    </nav>
  );
};
