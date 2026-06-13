import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import contentData from "@/data/contentData.json";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function Page2() {
  const container = useRef<HTMLDivElement>(null);
  const data = contentData.content.page2;

  // --- Cập nhật danh sách đường dẫn hình ảnh ---
  const customImages = {
    p1_directory: "./assets/1.PNG",
    p1_fileList: "./assets/2.png",
    p2_search: "./assets/3.png",
    p3_chat1: "./assets/4.png",
    p3_chat2: "./assets/5.png",
    p4_trello: "./assets/6.png",
    // 3 ảnh cho Bài 5
    p5_imgs: [
      "./assets/7.jpg", // Canva editor
      "./assets/8.png", // DALL-E gen 1
      "./assets/9.jpg"  // DALL-E gen 2
    ],
    // Ảnh Infographic cho Bài 6
    p6_infographic: "./assets/10.png",
  };

  const p1Text = {
    title: "Hệ thống hóa học liệu & Quản lý tài liệu kỹ thuật số",
    highlights: [
      {
        title: "Cấu trúc thư mục học tập",
        text: "Sắp xếp tài liệu theo từng bài học (Bài 1 - Bài 6) trong thư mục cha (Xuân -> Nhập môn CNS) giúp truy cập nhanh chóng.",
      },
      {
        title: "Tên tệp chi tiết & Dung lượng",
        text: "Các tệp Microsoft Word được đặt tên cụ thể (ví dụ: mã số 6.4.1), tiêu đề tiếng Việt và dung lượng, giúp định danh nhanh chóng.",
      },
      {
        title: "Tích hợp nội dung AI",
        text: "Các tệp tài liệu bao gồm các chủ đề về 'Sử dụng AI có trách nhiệm', 'Nhận diện lừa đảo', cho thấy sự tích hợp của AI.",
      },
    ],
  };

  useGSAP(() => {
    const textBlocks = gsap.utils.toArray<HTMLElement>('.rev-text');
    textBlocks.forEach((block) => {
      gsap.from(block, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: block,
          start: "top 85%",
        }
      });
    });

    const images = gsap.utils.toArray<HTMLElement>('.rev-img');
    images.forEach((img) => {
      gsap.from(img, {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: img,
          start: "top 80%",
        }
      });
    });
  }, { scope: container });

  const ImageFallback = (src: string, isWide = false) => {
    return (e: any) => {
      e.target.src = isWide 
        ? "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600"
        : "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800";
    }
  }

  return (
    <section id="page2" className="relative pb-32 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px]" ref={container}>
      {/* Title */}
      <div className="pt-24 pb-20 border-b border-[#E5B869]/20 mb-24 text-center rev-text">
        <div className="inline-block px-3 py-1 bg-[#E5B869]/10 text-[#E5B869] text-[10px] tracking-widest uppercase font-bold rounded-full mb-6">Dự án & Bài tập</div>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-white tracking-tight">
          {data.title}
        </h2>
      </div>

      <div className="flex flex-col gap-32 md:gap-48">
        
        {/* Project 1: Split Left Images, Right Text */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          <div className="w-full lg:w-[45%] p-4 bg-[#1C1917] rounded-[24px] border border-[#E5B869]/20 shadow-xl rev-img flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden bg-[#0C0A09] border border-white/10 p-2 flex items-center justify-center">
              <img src={customImages.p1_directory} className="w-full h-auto object-contain" alt="Directory Structure" />
            </div>
            <div className="rounded-xl overflow-hidden bg-[#0C0A09] border border-white/10 p-2 flex items-center justify-center">
              <img src={customImages.p1_fileList} className="w-full h-auto object-contain" alt="File List" />
            </div>
          </div>

          <div className="w-full lg:w-[55%] flex flex-col gap-8 rev-text">
            <h3 className="text-3xl md:text-4xl font-serif font-light text-[#E5B869] leading-tight">{p1Text.title}</h3>
            <div className="space-y-8">
              {p1Text.highlights?.map((hl, idx) => (
                <div key={idx}>
                  <h4 className="text-white text-[10px] tracking-widest uppercase font-bold mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" />
                    {hl.title}
                  </h4>
                  <p className="text-white/60 font-sans text-sm leading-relaxed max-w-xl">{hl.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project 2: Adaptive Showcase Center Image, Text Below */}
        <div className="flex flex-col gap-12 border-t border-white/5 pt-32">
          <div className="text-center rev-text max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-serif font-light text-[#E5B869] leading-tight mb-4">
              {data.projects[1].title || "Kỹ năng Tìm kiếm Nâng cao"}
            </h3>
          </div>
          
          <div className="w-full max-w-5xl mx-auto p-2 bg-[#1C1917] rounded-[24px] border border-[#E5B869]/20 shadow-xl rev-img z-10 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#E5B869]/10 blur-[80px] rounded-full -z-10" />
            <div className="w-full rounded-xl overflow-hidden bg-[#0C0A09] relative flex flex-col p-2 border border-white/5">
               <img src={customImages.p2_search} className="w-full h-auto object-contain rounded-lg" alt="Google Advanced Search Operators" />
            </div>
          </div>
          
          {data.projects[1].table && (
             <div className="w-full max-w-4xl mx-auto bg-[#1C1917]/50 rounded-[24px] border border-white/5 p-8 md:p-12 mt-4 rev-text">
               <h4 className="text-xl text-center text-white font-serif font-light mb-8 pb-6 border-b border-white/10">{data.projects[1].table.title}</h4>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {data.projects[1].table.rows?.map((row: any, idx: number) => (
                     <div key={idx} className="flex flex-col gap-2">
                        <h5 className="text-[#FF6B35] text-[10px] tracking-widest uppercase font-bold">{row.criteria}</h5>
                        <p className="text-sm text-white/60 font-sans leading-relaxed">{row.analysis}</p>
                     </div>
                  ))}
               </div>
             </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto rev-text mt-8 px-6">
             {data.projects[1].highlights?.map((hl: any, idx: number) => (
                <div key={idx} className="border-l border-[#E5B869]/20 pl-6">
                   <h4 className="text-[#E5B869] text-[10px] tracking-widest uppercase font-bold mb-3">{hl.title}</h4>
                   <p className="text-white/60 font-sans text-sm leading-relaxed">{hl.text}</p>
                </div>
             ))}
          </div>
        </div>

        {/* Project 3: Split Left Text, Right 2 Images */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start border-t border-white/5 pt-32">
          <div className="w-full lg:w-[45%] flex flex-col gap-6 order-2 lg:order-1 rev-text lg:sticky top-32">
            <div className="inline-block px-3 py-1 bg-[#E5B869]/10 text-[#E5B869] text-[10px] tracking-widest uppercase font-bold rounded-full w-max">AI Interaction</div>
            <h3 className="text-3xl md:text-4xl font-serif font-light text-white leading-tight">{data.projects[2].title}</h3>
            <p className="text-white/60 font-sans text-sm leading-relaxed max-w-xl">{data.projects[2].body}</p>
          </div>
          
          <div className="w-full lg:w-[55%] order-1 lg:order-2 flex flex-col gap-6 rev-img">
            <div className="p-2 bg-[#1C1917] rounded-[24px] border border-[#FF6B35]/20 shadow-xl group">
              <div className="w-full rounded-xl overflow-hidden bg-[#0C0A09] relative flex items-center justify-center p-2">
                <img src={customImages.p3_chat1} className="w-full h-auto object-contain rounded-lg" alt="AI Chat Prompt 1" />
              </div>
            </div>
            <div className="p-2 bg-[#1C1917] rounded-[24px] border border-[#FF6B35]/20 shadow-xl group">
              <div className="w-full rounded-xl overflow-hidden bg-[#0C0A09] relative flex items-center justify-center p-2">
                <img src={customImages.p3_chat2} className="w-full h-auto object-contain rounded-lg" alt="AI Chat Prompt 2" />
              </div>
            </div>
          </div>
        </div>

        {/* Project 4: Trello Board */}
        <div className="flex flex-col gap-12 items-center text-center border-t border-white/5 pt-32">
          <div className="max-w-4xl rev-text w-full">
             <h3 className="text-3xl md:text-5xl font-serif font-light text-[#E5B869] leading-tight mb-8">
               {data.projects[3].title || "Quản lý Dự án với Trello"}
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-12 border-t border-[#E5B869]/20 pt-12">
               {data.projects[3].highlights?.map((hl: any, idx: number) => (
                  <div key={idx} className="bg-[#1C1917] p-8 rounded-2xl border border-[#E5B869]/20 hover:bg-[#1C1917]/80 transition-colors">
                     <h4 className="text-white font-serif text-xl mb-3">{hl.title}</h4>
                     <p className="text-white/50 font-sans text-sm">{hl.text}</p>
                  </div>
               ))}
             </div>
          </div>
          
          <div className="w-full max-w-6xl mx-auto px-0 rev-img mt-8">
             <div className="p-3 bg-[#1C1917] rounded-[24px] border border-[#E5B869]/20 shadow-2xl">
               <div className="w-full rounded-xl overflow-hidden bg-[#0C0A09] flex items-center justify-center">
                 <img src={customImages.p4_trello} className="w-full h-auto max-h-[600px] object-contain rounded-lg" alt="Trello Board Interface" />
               </div>
             </div>
          </div>
        </div>

        {/* --- CẬP NHẬT PROJECT 5: Hug content ảnh --- */}
        <div className="flex flex-col gap-12 max-w-5xl mx-auto w-full pt-32 border-t border-white/5">
           <div className="text-center rev-text">
             <h3 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight mb-4">{data.projects[4].title}</h3>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {data.projects[4].highlights?.map((hl: any, idx: number) => (
                <div key={idx} className="rev-img group bg-[#1C1917] rounded-[24px] border border-[#E5B869]/20 overflow-hidden flex flex-col hover:-translate-y-2 transition-all duration-500 shadow-lg p-2">
                  
                  {/* Đã xóa aspect-square, giữ nguyên w-full */}
                  <div className="w-full bg-[#0C0A09] relative rounded-xl overflow-hidden p-2">
                     <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/80 to-transparent z-10 pointer-events-none" />
                     {/* Đổi h-full thành h-auto để ảnh tự quyết định chiều cao */}
                     <img 
                       src={customImages.p5_imgs[idx] || hl.image} 
                       alt={hl.title} 
                       className="w-full h-auto block rounded-lg transition duration-700 group-hover:scale-105" 
                       onError={ImageFallback(hl.image || '')} 
                     />
                  </div>
                  
                  <div className="p-6 md:p-8 flex-1 flex flex-col gap-4 relative z-20">
                     <h4 className="text-[#FF6B35] font-sans text-[10px] tracking-widest font-bold uppercase leading-relaxed">{hl.title}</h4>
                     <p className="text-white/60 font-sans text-sm flex-1">{hl.text}</p>
                  </div>
                </div>
             ))}
           </div>
           <div className="mt-8 p-8 bg-[#1C1917] rounded-3xl border border-[#E5B869]/20 rev-text relative overflow-hidden flex flex-col items-center text-center">
             <div className="w-12 h-[1px] bg-[#E5B869] mb-6"></div>
             <p className="text-white/80 font-serif font-light italic text-xl max-w-3xl">{data.projects[4].lessons}</p>
           </div>
        </div>

        {/* --- CẬP NHẬT PROJECT 6 & Reports: Hiển thị tiêu đề lớn và stack 2 ảnh --- */}
        <div className="flex flex-col gap-12 pt-32 border-t border-white/5">
          {/* Tiêu đề chính hiển thị to rõ */}
          <div className="text-center rev-text">
            <div className="inline-block px-3 py-1 bg-[#E5B869]/10 text-[#E5B869] text-[10px] tracking-widest uppercase font-bold rounded-full mb-6">Đạo đức & Trách nhiệm</div>
            <h3 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight mb-4">
              {data.projects[5].title || "Bài 6: Sử dụng AI có trách nhiệm trong học tập và nghiên cứu"}
            </h3>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
            
            {/* Cột trái: Stack ảnh mặc định và ảnh Infographic */}
            <div className="w-full lg:w-[40%] flex flex-col gap-8 rev-img">
              {/* Ảnh 1: Ảnh minh họa mặc định */}
              <div className="aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-[#1C1917] border border-[#FF6B35]/20 p-2 shadow-xl relative group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0C0A09] z-10 opacity-80" />
                <div className="w-full h-full rounded-xl overflow-hidden relative flex items-center justify-center bg-black">
                  <img src={data.projects[5].image} className="w-full h-full object-cover" onError={ImageFallback(data.projects[5].image)} alt={data.projects[5].title} />
                </div>
              </div>

              {/* Ảnh 2: Infographic Hướng dẫn sinh tồn */}
              <div className="w-full rounded-[24px] overflow-hidden bg-[#1C1917] border border-[#E5B869]/20 p-2 shadow-xl group">
                <div className="w-full h-full rounded-xl overflow-hidden relative flex items-center justify-center bg-black">
                  <img src={customImages.p6_infographic} className="w-full h-auto object-contain" alt="Hướng dẫn sinh tồn với AI" />
                </div>
              </div>
            </div>
            
            {/* Cột phải: Nội dung văn bản */}
            <div className="w-full lg:w-[60%] flex flex-col gap-16 rev-text pt-4">
              <div className="space-y-10">
                {data.projects[5].principles?.map((p: any, idx: number) => (
                  <div key={idx} className="group flex gap-6 pb-6 border-b border-white/5">
                    <div className="text-[10px] uppercase tracking-widest text-[#E5B869] font-bold opacity-50 group-hover:opacity-100 transition-opacity mt-1 w-12">
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-[#E5B869] font-serif text-xl mb-2">{p.title}</h4>
                      <p className="text-white/60 font-sans text-sm leading-relaxed">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-[#1C1917] p-8 md:p-12 rounded-[24px] border border-[#E5B869]/20 shadow-sm relative overflow-hidden">
                 <h4 className="text-[#FF6B35] text-[10px] tracking-widest uppercase font-bold mb-6">Thách thức đạo đức & Giải pháp</h4>
                 <div className="space-y-8 mt-6">
                    <div>
                      <span className="inline-block px-2 py-1 border border-white/20 text-white/60 text-[10px] font-bold tracking-widest rounded-sm uppercase mb-3">Vấn Đề</span>
                      <p className="text-white/80 font-sans text-sm leading-relaxed">{data.projects[5].challenges?.issue}</p>
                    </div>
                    <div>
                      <span className="inline-block px-2 py-1 border border-[#E5B869]/40 text-[#E5B869] text-[10px] font-bold tracking-widest rounded-sm uppercase mb-3">Giải pháp</span>
                      <p className="text-white/80 font-sans text-sm leading-relaxed">{data.projects[5].challenges?.solution}</p>
                    </div>
                 </div>
              </div>

              {/* Reports CTA Section */}
              <div className="pt-12 border-t border-[#E5B869]/20 flex flex-col items-start gap-8">
                <h4 className="text-2xl font-serif font-light text-[#E5B869]">{data.projects[6]?.title || "Báo cáo & Tổng kết"}</h4>
                <div className="flex flex-wrap gap-4">
                    {data.projects[6]?.links?.map((link: any, idx: number) => (
                      <a 
                        href={link.url} 
                        key={idx}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={cn(
                          "px-6 py-2 rounded-full font-sans text-[10px] uppercase font-bold tracking-widest transition-all duration-300 flex items-center gap-3",
                          idx === 0 
                            ? "border border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35] hover:text-black"
                            : "border border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35] hover:text-black"
                        )}
                      >
                        {link.label}
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}