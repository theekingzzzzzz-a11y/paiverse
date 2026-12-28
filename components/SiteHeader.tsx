"use client";
import Link from "next/link";
import { useState } from "react";

const links=[['Beranda','/'],['Tentang','/tentang'],['Kepengurusan','/kepengurusan'],['Sejarah','/sejarah'],['Berita','/berita'],['Agenda','/agenda'],['Dokumentasi','/dokumentasi'],['Arsip','/arsip'],['Kontak','/kontak']];
export default function SiteHeader(){const [open,setOpen]=useState(false);return <>
<div className="bg-[#641f32] py-2 text-center text-[10px] tracking-[.25em] text-[#f7e9dd]">UNIVERSITAS ISLAM NUSANTARA · BANDUNG</div>
<header className="sticky top-0 z-50 border-b border-[#641f32]/10 bg-[#f7f3eb]/95 backdrop-blur-md"><div className="container flex h-20 items-center justify-between">
<Link href="/" className="leading-none"><span className="block text-2xl font-black tracking-[-.07em] text-[#641f32]">PAI<span className="font-light">VERSE.</span></span><span className="mt-1 block text-[8px] tracking-[.2em] text-[#79645b]">HIMA PAI UNINUS</span></Link>
<nav className="hidden items-center gap-5 xl:flex">{links.map(([label,href])=><Link key={href} href={href} className="text-[11px] font-medium text-[#51433d] transition hover:text-[#a13d55]">{label}</Link>)}</nav>
<div className="flex items-center gap-2"><Link href="/admin/login" className="hidden border border-[#641f32] px-4 py-3 text-[10px] font-bold tracking-wider text-[#641f32] transition hover:bg-[#641f32] hover:text-white sm:block">ADMIN ↗</Link><button onClick={()=>setOpen(!open)} className="border border-[#641f32] px-3 py-2 text-sm xl:hidden" aria-label="Menu">☰</button></div>
</div>{open&&<nav className="border-t border-[#641f32]/10 bg-[#f7f3eb] px-5 py-4 xl:hidden"><div className="container grid gap-2 sm:grid-cols-2">{links.map(([label,href])=><Link onClick={()=>setOpen(false)} key={href} href={href} className="px-3 py-3 text-sm text-[#51433d]">{label}</Link>)}<Link href="/admin/login" className="px-3 py-3 text-sm font-bold text-[#641f32]">Admin ↗</Link></div></nav>}</header></>}
