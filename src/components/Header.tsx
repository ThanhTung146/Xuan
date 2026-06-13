import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [activeSection, setActiveSection] = useState("page1");

  useEffect(() => {
    const handleScroll = () => {
      const page1 = document.getElementById("page1");
      const page2 = document.getElementById("page2");
      const page3 = document.getElementById("page3");

      const scrollPosition = window.scrollY + window.innerHeight / 2;

      if (page3 && scrollPosition >= page3.offsetTop) {
        setActiveSection("page3");
      } else if (page2 && scrollPosition >= page2.offsetTop) {
        setActiveSection("page2");
      } else {
        setActiveSection("page1");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };

  const navItems = [
    { id: "page1", label: "01. TRANG CHỦ" },
    { id: "page2", label: "02. DỰ ÁN" },
    { id: "page3", label: "03. TỔNG KẾT" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="h-20 px-6 md:px-12 bg-[#1C1917]/80 backdrop-blur-[12px] border-b border-[#E5B869]/20 flex items-center justify-between transition-all">
        <div className="text-xl tracking-[0.2em] text-[#E5B869] font-serif font-bold uppercase hidden md:block">XUÂN PORTFOLIO</div>
        <div className="flex items-center gap-6 md:gap-8 text-[10px] tracking-[0.3em] uppercase font-sans font-semibold">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "relative flex flex-col items-center transition-opacity duration-300 cursor-pointer focus:outline-none",
                activeSection === item.id ? "text-[#E5B869]" : "text-white/40 hover:text-white/100"
              )}
            >
              {item.label}
              {activeSection === item.id && (
                <div className="w-1 h-1 bg-[#E5B869] rounded-full mt-1" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
