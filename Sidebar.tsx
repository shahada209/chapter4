"use client";

import { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

type SidebarProps = {
  children: ReactNode;
  title: string;
};

export default function Sidebar({ children, title }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [navShrink, setNavShrink] = useState(false);

  
  useEffect(() => {
    const handleScroll = () => {
      setNavShrink(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 80, damping: 12 }}
            className="fixed top-0 left-0 h-full w-64 bg-[#4E342E] text-white p-6 z-50 shadow-xl"
          >
            <motion.h2
              className="text-3xl font-bold mb-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              𝓢𝓱𝓪𝓱𝓪𝓭𝓪
            </motion.h2>

            <nav className="flex flex-col space-y-6 text-xl font-medium">
              {[
                { name: "Home", href: "/" },
                { name: "Profile", href: "/profil" },
                { name: "News", href: "/berita" },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="hover:text-[#E6D3B3] transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      
      <motion.header
        animate={{
          backgroundColor: navShrink ? "#3a231f" : "#4E342E",
          paddingTop: navShrink ? "0.6rem" : "1.1rem",
          paddingBottom: navShrink ? "0.6rem" : "1.1rem",
          boxShadow: navShrink ? "0px 4px 10px rgba(0,0,0,0.3)" : "none",
        }}
        className="fixed top-0 w-full z-30 text-white transition-all duration-300"
      >
        <nav className="container mx-auto flex justify-between items-center px-4">
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Link href="/" className="text-3xl font-bold tracking-wide">
              𝓢𝓱𝓪𝓱𝓪𝓭𝓪
            </Link>
          </motion.div>

          {/* MENU DESKTOP */}
          <div className="hidden md:flex space-x-8 text-lg">
            {["Home", "Profile", "News"].map((item, i) => (
              <motion.div
                key={item}
                className="group relative"
                whileHover={{ scale: 1.1 }}
              >
                <Link
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="hover:text-[#E6D3B3]"
                >
                  {item}
                </Link>
                
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#E6D3B3] transition-all group-hover:w-full"></span>
              </motion.div>
            ))}
          </div>

          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none z-50"
          >
            <motion.div animate={isOpen ? "open" : "close"}>
              <motion.span
                className="block w-8 h-[3px] bg-white"
                variants={{
                  open: { rotate: 45, y: 6 },
                  close: { rotate: 0, y: 0 },
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-8 h-[3px] bg-white my-1"
                variants={{
                  open: { opacity: 0 },
                  close: { opacity: 1 },
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-8 h-[3px] bg-white"
                variants={{
                  open: { rotate: -45, y: -6 },
                  close: { rotate: 0, y: 0 },
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </button>
        </nav>
      </motion.header>

     
      <div className="container mx-auto px-4 pt-32 text-3xl font-bold">
        {title}
      </div>

      
      <motion.main
        className="container mx-auto px-4 mt-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
      {/* FOOTER KONTAK */}
<motion.footer
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  className="mt-20 bg-[#3a231f] text-white py-10 px-6 md:px-16"
>
  <div className="container mx-auto grid md:grid-cols-3 gap-10">

    {/* BRAND */}
    <div>
      <h3 className="text-2xl font-bold mb-3">𝓢𝓱𝓪𝓱𝓪𝓭𝓪</h3>
      <p className="text-[#E6D3B3] leading-relaxed">
        Website resmi informasi & layanan.  
        Hubungi kami kapan saja jika ada pertanyaan.
      </p>
    </div>

    {/* CONTACT INFO */}
    <div>
      <h3 className="text-xl font-semibold mb-3">Kontak</h3>
      <ul className="space-y-2 text-[#E6D3B3]">
        <li>Email: shahada@gmail.com</li>
        <li>WhatsApp: 08xx-xxxx-xxxx</li>
        <li>Alamat: Jakarta, Indonesia</li>
      </ul>
    </div>

    {/* SOSIAL MEDIA */}
    <div>
      <h3 className="text-xl font-semibold mb-3">Sosial Media</h3>
      <div className="flex space-x-5">
        {["Instagram", "Facebook", "YouTube"].map((sosmed, i) => (
          <motion.a
            key={sosmed}
            href="#"
            whileHover={{ scale: 1.2 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-[#E6D3B3] hover:text-white text-lg"
          >
            {sosmed}
          </motion.a>
        ))}
      </div>
    </div>

  </div>

  <div className="text-center text-sm mt-10 text-[#c7b8a1]">
    © {new Date().getFullYear()} Shahada. All rights reserved.
  </div>
</motion.footer>

    </>
  );
}
