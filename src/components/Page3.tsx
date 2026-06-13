import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import contentData from "@/data/contentData.json";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function Page3() {
  const container = useRef<HTMLDivElement>(null);
  const data = contentData.content.page3;

  // --- Cập nhật hình ảnh chủ đề Công nghệ / AI phù hợp với tone màu ---
  const customImages = {
    // Ảnh nền background cho Part 2 
    part2_bg: "/./assetsg.png",
    
    // Ảnh Thách thức: Gợi sự phức tạp, hỗn loạn của dữ liệu
    challenge: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
    
    // Ảnh Giải pháp mới: Gợi ý tưởng về AI, con chip tương lai, sự khai sáng
    solution: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop"
  };

  useGSAP(() => {
    const textBlocks = gsap.utils.toArray<HTMLElement>('.rev-text-p3');
    textBlocks.forEach((block) => {
      gsap.from(block, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: block,
          start: "top 80%",
        }
      });
    });

    gsap.from('.mosaic-card', {
      scale: 0.95,
      y: 30,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".mosaic-container",
        start: "top 75%",
      }
    });
    
    gsap.from('.footer-banner', {
      clipPath: "inset(0 100% 0 0)",
      duration: 1.5,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: ".footer-banner",
        start: "top 85%",
      }
    });
  }, { scope: container });

  const ImageFallback = (src: string, isWide = false) => {
    return (e: any) => {
      e.target.src = isWide 
        ? "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=1600"
        : "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800";
    }
  }

  return (
    <section id="page3" className="relative min-h-screen" ref={container}>
      
      {/* Title */}
      <div className="pt-24 pb-12 text-center rev-text-p3">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-light text-[#E5B869] tracking-tight">
          {data.title}
        </h2>
      </div>

      {/* Part 1: Hero Background Layout */}
      <div className="relative w-[100vw] left-1/2 -translate-x-1/2 min-h-[70vh] py-24 md:py-32 mb-32 flex items-center justify-center overflow-hidden view-hero border-y border-[#E5B869]/20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-warm-obsidian/40 backdrop-blur-sm z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-transparent to-[#0C0A09] z-20" />
          <img 
            src={data.sections[0].image} 
            alt={data.sections[0].title}
            className="w-full h-full object-cover grayscale-[30%] opacity-40 scale-105"
            onError={ImageFallback(data.sections[0].image || '', true)}
          />
        </div>
        
        {/* Content */}
        <div className="relative z-30 max-w-4xl px-6 mx-auto text-center rev-text-p3 flex flex-col items-center gap-12">
           <div className="inline-block px-3 py-1 bg-white/5 text-white/60 border border-white/10 text-[10px] tracking-widest uppercase font-bold rounded-full mb-2">Hành Trình</div>
           <h3 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight max-w-2xl">{data.sections[0].title}</h3>
           <p className="text-lg md:text-xl text-[#E5B869] font-serif italic max-w-3xl leading-relaxed">"{data.sections[0].intro}"</p>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 md:mt-12 text-left text-[10px] font-sans pt-12 border-t border-[#E5B869]/20">
             {data.sections[0].points?.map((point: any, idx: number) => (
                <div key={idx} className="flex flex-col gap-3">
                   <h4 className="text-[#FF6B35] font-bold tracking-widest uppercase">{point.title}</h4>
                   <p className="text-white/60 leading-relaxed text-sm">{point.text}</p>
                </div>
             ))}
           </div>
        </div>
      </div>

      {/* --- CẬP NHẬT PART 2: Cấu trúc lại xếp lớp hiển thị ảnh --- */}
      <div className="relative w-[100vw] left-1/2 -translate-x-1/2 py-24 md:py-32 mb-32 border-y border-white/5">
        
        {/* Lớp Background bao phủ toàn bộ vùng Part 2 */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#0C0A09]">
          {/* 1. Ảnh nền ở dưới cùng (nâng opacity lên 40% để dễ thấy) */}
          <img 
            src={data.sections[0].image} 
            alt="Abstract Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 z-0"
            onError={ImageFallback(data.sections[0].image || '', true)}
          />
          {/* 2. Lớp tối mờ đè lên để text dễ đọc */}
          <div className="absolute inset-0 bg-[#0C0A09]/70 backdrop-blur-[2px] z-10" />
          {/* 3. Lớp viền Gradient chuyển mượt với các section khác */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0A09] via-transparent to-[#0C0A09] z-20" />
        </div>

        {/* Khung nội dung chính */}
        <div className="relative z-30 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px]">
          <div className="text-center rev-text-p3 mb-20">
            <h3 className="text-3xl md:text-5xl font-serif font-light text-white tracking-tight">
              {data.sections[1].title}
            </h3>
          </div>
          
          <div className="mosaic-container flex flex-col md:flex-row w-full max-w-5xl mx-auto border border-[#E5B869]/20 rounded-[24px] overflow-hidden shadow-2xl bg-[#1C1917]">
             {/* Card 1: Challenge */}
             <div className="mosaic-card group relative w-full md:w-1/2 aspect-square md:aspect-auto md:h-[600px] overflow-hidden cursor-crosshair border-b md:border-b-0 md:border-r border-[#E5B869]/20 p-2 bg-[#0C0A09]">
                <div className="w-full h-full rounded-xl overflow-hidden relative">
                  <img src={customImages.challenge} alt="Thách thức" className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[30%] transition-all duration-700 group-hover:scale-110 group-hover:blur-sm" onError={ImageFallback(customImages.challenge)} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/50 to-transparent group-hover:bg-[#0C0A09]/80 transition-colors duration-500" />
                  
                  <div className="absolute inset-0 p-10 md:p-12 flex flex-col justify-end">
                    <span className="text-6xl font-serif text-[#FF6B35]/20 absolute top-8 left-8 transition-opacity duration-500 group-hover:opacity-100 font-light">01</span>
                    <div className="translate-y-4 opacity-50 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 will-change-transform">
                      <h4 className="text-[10px] tracking-widest font-bold uppercase text-[#FF6B35] mb-4 pb-2 border-b border-[#FF6B35]/30 inline-block">{data.sections[1].points?.[0].title}</h4>
                      <p className="text-white/80 font-sans text-sm leading-relaxed">{data.sections[1].points?.[0].text}</p>
                    </div>
                  </div>
                </div>
             </div>
             
             {/* Card 2: Solution (Ảnh Mới) */}
             <div className="mosaic-card group relative w-full md:w-1/2 aspect-square md:aspect-auto md:h-[600px] overflow-hidden cursor-crosshair p-2 bg-[#0C0A09]">
                <div className="w-full h-full rounded-xl overflow-hidden relative">
                  <img src={customImages.solution} alt="Giải pháp" className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[30%] transition-all duration-700 group-hover:scale-110 group-hover:blur-sm" onError={ImageFallback(customImages.solution)} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/50 to-transparent group-hover:bg-[#0C0A09]/80 transition-colors duration-500" />
                  
                  <div className="absolute inset-0 p-10 md:p-12 flex flex-col justify-end">
                    <span className="text-6xl font-serif text-[#E5B869]/20 absolute top-8 right-8 transition-opacity duration-500 group-hover:opacity-100 font-light">02</span>
                    <div className="translate-y-4 opacity-50 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 will-change-transform">
                      <h4 className="text-[10px] tracking-widest font-bold uppercase text-[#E5B869] mb-4 pb-2 border-b border-[#E5B869]/30 inline-block">{data.sections[1].points?.[1].title}</h4>
                      <p className="text-white/80 font-sans text-sm leading-relaxed">{data.sections[1].points?.[1].text}</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Part 3: Adaptive Showcase Vision */}
      <div className="w-[100vw] relative left-1/2 -translate-x-1/2 pt-24 min-h-screen flex flex-col justify-between border-t border-[#E5B869]/20">
         <div className="max-w-4xl mx-auto px-6 text-center rev-text-p3 mb-16 flex-1 flex flex-col justify-center">
            <h3 className="text-4xl md:text-5xl lg:text-7xl font-serif font-light text-[#E5B869] mb-12">{data.sections[2].title}</h3>
            <p className="text-lg md:text-xl text-white/60 font-serif italic leading-relaxed mb-20 max-w-3xl mx-auto">
              "{data.sections[2].intro}"
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {data.sections[2].points?.map((point: any, idx: number) => (
                 <div key={idx} className="flex flex-col gap-4 p-8 bg-[#1C1917] rounded-[24px] border border-[#E5B869]/20 relative overflow-hidden group hover:border-[#E5B869]/50 transition-colors">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#FF6B35] relative z-10">{point.title}</h4>
                    <p className="text-white/60 font-sans text-sm leading-relaxed relative z-10">{point.text}</p>
                 </div>
              ))}
            </div>
         </div>
         
         {/* Footer Banner */}
         <div className="h-[50vh] min-h-[400px] w-full relative footer-banner mt-16 bg-[#1C1917] border-t border-[#E5B869]/20 p-2">
           <div className="w-full h-full rounded-t-3xl overflow-hidden relative">
              <img src={data.sections[2].image} alt="Vision" className="w-full h-full object-cover opacity-60 grayscale-[20%]" onError={ImageFallback(data.sections[2].image || '', true)} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/80 to-transparent" />
              
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center w-full">
                 <h2 className="text-7xl md:text-8xl lg:text-9xl font-serif font-light text-white/5 uppercase tracking-tighter whitespace-nowrap">Portfolio</h2>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center">
                   <p className="text-[#E5B869] font-sans text-[10px] tracking-[0.4em] uppercase font-bold">Ready for the future</p>
                 </div>
              </div>
           </div>
         </div>
      </div>
      
    </section>
  );
}