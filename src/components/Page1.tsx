import { useRef, React } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import contentData from "@/data/contentData.json";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

// Hàm helper để render icon SVG dựa theo tên sở thích
const getHobbyIcon = (title: string) => {
  const normalizedTitle = title.toLowerCase();
  const svgClasses = "w-4 h-4 object-contain opacity-60 group-hover:opacity-100 transition-opacity stroke-[#FF6B35]";

  // 1. Chạy bộ
  if (normalizedTitle.includes('chạy')) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={svgClasses}>
        <path d="M4 16v-2.38C4 11.5 7.14 9 11 9h1a4 4 0 0 1 4 4v3"/>
        <path d="M12 20v-8"/>
        <path d="M16 20h2a2 2 0 0 0 2-2v-1.5"/>
        <path d="M8 20H6a2 2 0 0 1-2-2v-1.5"/>
      </svg>
    );
  }
  
  // 2. Đạp xe
  if (normalizedTitle.includes('đạp')) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={svgClasses}>
        <circle cx="18.5" cy="17.5" r="3.5"/>
        <circle cx="5.5" cy="17.5" r="3.5"/>
        <circle cx="15" cy="5" r="1"/>
        <path d="M12 17.5V14l-3-3 4-3 2 3h2"/>
      </svg>
    );
  }

  // 3. Xem phim
  if (normalizedTitle.includes('phim')) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={svgClasses}>
        <rect width="18" height="18" x="3" y="3" rx="2"/>
        <path d="M7 3v18"/>
        <path d="M3 7h2.2"/>
        <path d="M3 12h2.2"/>
        <path d="M3 17h2.2"/>
        <path d="M17 3v18"/>
        <path d="M18.8 7H21"/>
        <path d="M18.8 12H21"/>
        <path d="M18.8 17H21"/>
      </svg>
    );
  }

  // 4. Học ngoại ngữ
  if (normalizedTitle.includes('ngoại ngữ') || normalizedTitle.includes('tiếng')) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={svgClasses}>
        <path d="m5 8 6 6"/>
        <path d="m4 14 6-6 2-3"/>
        <path d="M2 5h12"/>
        <path d="M7 2h1"/>
        <path d="m22 22-5-10-5 10"/>
        <path d="M14 18h6"/>
      </svg>
    );
  }

  // Fallback icon (Mặc định)
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={svgClasses}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 8v4l3 3"/>
    </svg>
  );
};

export default function Page1() {
  const container = useRef<HTMLDivElement>(null);
  const data = contentData.content.page1;
  
  useGSAP(() => {
    gsap.fromTo(".hero-text", 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      }
    );
    
    gsap.fromTo(".hero-image", 
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.3,
      }
    );

    gsap.fromTo(".bento-item",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.8,
      }
    );
  }, { scope: container });

  return (
    <section id="page1" className="relative min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px]" ref={container}>
      {/* Background Outer Glow */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-[#E5B869]/5 blur-[100px] pointer-events-none rounded-full" />

      {/* Split Dashboard */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative items-start">
        {/* Left: Scrollable Text (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col gap-8 order-2 lg:order-1 pt-8">
          <div className="hero-text inline-block self-start px-3 py-1 bg-[#FF6B35]/10 text-[#FF6B35] text-[10px] tracking-widest uppercase font-bold rounded-full">
            Nhập môn Công nghệ số & AI
          </div>
          <h1 className="hero-text text-5xl md:text-6xl lg:text-7xl font-serif font-light text-[#E5B869] leading-tight tracking-tight">
            <span className="block">Hệ Thống Hóa</span>
            <span className="italic font-normal text-white">Năng Lực Số</span>
          </h1>
          <div className="hero-text text-white/50 leading-relaxed text-sm font-sans space-y-6 max-w-[480px]">
             {data.hero.description.split('\n').map((paragraph: string, index: number) => (
               <p key={index}>{paragraph}</p>
             ))}
          </div>
        </div>

        {/* Right: Static Image (40%) */}
        <div className="w-full lg:w-[40%] lg:sticky top-32 order-1 lg:order-2 hero-image relative group mt-8">
           <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35]/10 to-transparent rounded-[24px] pointer-events-none z-10 mix-blend-overlay"></div>
           <div className="relative rounded-[24px] overflow-hidden bg-[#1C1917] border border-[#E5B869]/20 p-2 shadow-2xl">
             <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#0C0A09]">
               <img 
                 src={data.hero.image} 
                 alt={data.hero.title} 
                 className="w-full h-full object-cover grayscale-[20%] transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0" 
                 onError={(e) => {
                   (e.target as HTMLImageElement).src = "./assets/p1_hero_profile_01.jpg";
                 }}
               />
               <div className="absolute bottom-8 left-8 z-20">
                 <div className="text-4xl font-serif italic text-white opacity-20">Digital CV</div>
                 <div className="w-12 h-[1px] bg-[#FF6B35] mt-2"></div>
               </div>
             </div>
           </div>
        </div>
      </div>
      
      {/* Bento Grid: Hobbies at the bottom center */}
      <div className="mt-24 lg:mt-32 max-w-4xl mx-auto bento-container relative z-10 border-t border-white/5 pt-12">
        <h2 className="hero-text text-[10px] tracking-widest uppercase font-bold text-[#E5B869] text-center mb-8">{data.info.title} & Sở thích</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Info Details wrapped as bento items spanning 2 cols */}
          {data.info.details.map((detail: any, idx: number) => (
            <div key={`detail-${idx}`} className="bento-item col-span-2 bg-[#1C1917] p-6 rounded-2xl border border-[#E5B869]/20 shadow-sm flex flex-col justify-center transition-colors duration-300 hover:bg-[#1C1917]/50">
              <h3 className="text-[10px] tracking-widest text-[#E5B869] uppercase font-bold mb-2">{detail.label}</h3>
              <span className="text-2xl text-white font-serif">{detail.value}</span>
            </div>
          ))}

          {/* Hobbies taking 1 col each */}
          {data.info.hobbies.map((hobby: any, idx: number) => (
             <div key={`hobby-${idx}`} className="bento-item group bg-[#1C1917] border border-[#E5B869]/20 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 transition-colors duration-300 hover:bg-[#1C1917]/50 shadow-sm">
               <div className="w-8 h-8 rounded-full border border-[#FF6B35]/30 flex items-center justify-center mb-1 group-hover:border-[#FF6B35]/70 transition-colors">
                  {getHobbyIcon(hobby.title)}
               </div>
               <span className="text-[10px] font-sans text-white/50 uppercase tracking-widest group-hover:text-white transition-colors text-center">{hobby.title}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}