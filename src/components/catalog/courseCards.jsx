import { memo } from 'react';

export const CardGenAI = memo(function CardGenAI({ id, enrolled, onPreview, onEnroll, theme }) {
  return theme === 'dark' ? (
<div className="h-full group rounded-3xl bg-surface-container border border-outline-variant/70 shadow-lg hover:border-primary/60 transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-black">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" data-alt="Futuristic digital neural networks and luminous machine learning architecture nodes rendered in deep navy and electric cobalt blue lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSthtE47XQhdYzQqd0w6hg4YG7m5-hWVcr03t-yaZWVYILF-vDUPQAVSFRiJL6jorPpS23p21Q0YD4N-nLtaPYCmNS6B7HMzpGvohYgz2gHuA2CtYPFAaeDZlQYVN88ZnAUv7frnZPjDPntonF0IYDXZ9g1IGKHEHmZ9vZ4iwa66Amg7I6XXodYau_CMNR6TcsxE1efsjCXelsRclAuNmOoK-XF5i6fVN65xAxiGU" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-primary text-white font-label-sm text-[10px] font-bold tracking-wider shadow">
              BESTSELLER
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white font-label-sm text-[11px] backdrop-blur-sm border border-white/10">
              12 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-outline">
<span className="font-label-sm text-label-sm text-indigo-400 font-semibold">Tech &amp; AI</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-white font-bold">
<span className="material-symbols-outlined text-[15px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (4,210)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold mt-2 group-hover:text-indigo-300 transition-colors">
                Generative AI &amp; LLM Systems Architecture
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Learn fine-tuning, RAG pipelines, transformer engineering, and deployment with Sophia Chen (Ex-OpenAI).
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2 border-t border-outline-variant/40">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-white">$89</span>
<span className="font-label-sm text-[11px] text-outline line-through">$180</span>
</div>
<span className="px-2 py-0.5 rounded bg-primary/20 text-indigo-300 border border-primary/30 font-label-sm text-[11px] font-bold">Free for Pro</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container-high text-white font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md text-center transition-colors shadow-md shadow-primary/20 ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  ) : (
<div className="h-full group rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Futuristic digital neural networks and luminous machine learning architecture nodes rendered in deep navy and electric cobalt blue lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSthtE47XQhdYzQqd0w6hg4YG7m5-hWVcr03t-yaZWVYILF-vDUPQAVSFRiJL6jorPpS23p21Q0YD4N-nLtaPYCmNS6B7HMzpGvohYgz2gHuA2CtYPFAaeDZlQYVN88ZnAUv7frnZPjDPntonF0IYDXZ9g1IGKHEHmZ9vZ4iwa66Amg7I6XXodYau_CMNR6TcsxE1efsjCXelsRclAuNmOoK-XF5i6fVN65xAxiGU" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-secondary text-on-secondary font-label-sm text-[10px] font-bold tracking-wider">
              BESTSELLER
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-white font-label-sm text-[11px] backdrop-blur-sm">
              12 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-label-sm text-label-sm text-secondary font-semibold">Tech &amp; AI</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-bold">
<span className="material-symbols-outlined text-[15px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (4,210)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-2 group-hover:text-secondary transition-colors">
                Generative AI &amp; LLM Systems Architecture
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Learn fine-tuning, RAG pipelines, transformer engineering, and deployment with Sophia Chen (Ex-OpenAI).
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">$89</span>
<span className="font-label-sm text-[11px] text-outline line-through">$180</span>
</div>
<span className="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-[11px] font-bold">Free for Pro</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md text-center transition-colors shadow-sm ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  );
});

export const CardUIUX = memo(function CardUIUX({ id, enrolled, onPreview, onEnroll, theme }) {
  return theme === 'dark' ? (
<div className="h-full group rounded-3xl bg-surface-container border border-outline-variant/70 shadow-lg hover:border-primary/60 transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-black">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" data-alt="Interactive glass UI widgets and modern motion design prototypes arranged neatly on a high-resolution canvas with vibrant purple and indigo accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd6WC-zLRqLqaBSc4o4qbkEhCkeFHAlh5jeoJURVnzrJZNqojumnh4_XvR-ahUWEqX_Frs7mpvZQxSwhmfLUBmzVWsDTbyd2EtGjnqEBgJoH2RmFMrgXUpBFbiG8h5ts7owNFOXUbHsTWV8Il0bpGqfk5JKeqdGMhPOTAfSEKhvCpYZHy7bpRQ9UGfJFUYDSjzWTyGuKvnph8gvquxHK90mrFIquQnAbCKbIOSGK8" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-indigo-600 text-white font-label-sm text-[10px] font-bold tracking-wider shadow">
              POPULAR
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white font-label-sm text-[11px] backdrop-blur-sm border border-white/10">
              8 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-outline">
<span className="font-label-sm text-label-sm text-indigo-400 font-semibold">UI/UX Design</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-white font-bold">
<span className="material-symbols-outlined text-[15px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.8 (2,890)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold mt-2 group-hover:text-indigo-300 transition-colors">
                Interactive UI/UX &amp; Micro-Interactions
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Design expressive digital products in Figma, master advanced prototyping, and deliver tokens with Marcus Thorne.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2 border-t border-outline-variant/40">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-white">Free Preview</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant font-label-sm text-[11px] font-medium">Intermediate</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container-high text-white font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md text-center transition-colors shadow-md shadow-primary/20 ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  ) : (
<div className="h-full group rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Interactive glass UI widgets and modern motion design prototypes arranged neatly on a high-resolution canvas with vibrant purple and indigo accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd6WC-zLRqLqaBSc4o4qbkEhCkeFHAlh5jeoJURVnzrJZNqojumnh4_XvR-ahUWEqX_Frs7mpvZQxSwhmfLUBmzVWsDTbyd2EtGjnqEBgJoH2RmFMrgXUpBFbiG8h5ts7owNFOXUbHsTWV8Il0bpGqfk5JKeqdGMhPOTAfSEKhvCpYZHy7bpRQ9UGfJFUYDSjzWTyGuKvnph8gvquxHK90mrFIquQnAbCKbIOSGK8" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[10px] font-bold tracking-wider">
              POPULAR
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-white font-label-sm text-[11px] backdrop-blur-sm">
              8 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-label-sm text-label-sm text-secondary font-semibold">UI/UX Design</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-bold">
<span className="material-symbols-outlined text-[15px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.8 (2,890)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-2 group-hover:text-secondary transition-colors">
                Interactive UI/UX &amp; Micro-Interactions
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Design expressive digital products in Figma, master advanced prototyping, and deliver tokens with Marcus Thorne.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">Free Preview</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-medium">Intermediate</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md text-center transition-colors shadow-sm ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  );
});

export const CardAlgoTrading = memo(function CardAlgoTrading({ id, enrolled, onPreview, onEnroll, theme }) {
  return theme === 'dark' ? (
<div className="h-full group rounded-3xl bg-surface-container border border-outline-variant/70 shadow-lg hover:border-primary/60 transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-black">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" data-alt="Quantitative trading candlestick charts and multi-dimensional financial market heatmaps illuminated with deep blue and warm amber analytics highlights." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqNkeKD2A9AKtwnkUK47BjYpLGm1Skg7muTosAKJ5i55jj5BRMeu1IMR2Rl1Dcw6JTHt3Aq-ligmbSYXgw-oa3ZfqY_2iAwAJ2VcdU5_-gOgMWwJZ_DGS4Z6X80NPJALdBT1-Lu_lu-qu1W2D2gsqte6Z-zqfNw9k_z2lDWDaMx3KjI2JYW_Ge1EteBk24lvBTMWCn-WIIUKr_n9BJTxjYlMO0lhPopwtZ_9BmGlk" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white font-label-sm text-[10px] font-bold tracking-wider shadow">
              FINTECH
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white font-label-sm text-[11px] backdrop-blur-sm border border-white/10">
              10 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-outline">
<span className="font-label-sm text-label-sm text-indigo-400 font-semibold">Business &amp; Finance</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-white font-bold">
<span className="material-symbols-outlined text-[15px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (1,740)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold mt-2 group-hover:text-indigo-300 transition-colors">
                Python for Algorithmic Trading &amp; Quant
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Build backtesting engines, statistical arbitrage strategies, and order routing systems with Quant Analyst Priya Sharma.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2 border-t border-outline-variant/40">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-white">$79</span>
<span className="font-label-sm text-[11px] text-outline line-through">$149</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant font-label-sm text-[11px] font-medium">All Levels</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container-high text-white font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md text-center transition-colors shadow-md shadow-primary/20 ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  ) : (
<div className="h-full group rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Quantitative trading candlestick charts and multi-dimensional financial market heatmaps illuminated with deep blue and warm amber analytics highlights." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqNkeKD2A9AKtwnkUK47BjYpLGm1Skg7muTosAKJ5i55jj5BRMeu1IMR2Rl1Dcw6JTHt3Aq-ligmbSYXgw-oa3ZfqY_2iAwAJ2VcdU5_-gOgMWwJZ_DGS4Z6X80NPJALdBT1-Lu_lu-qu1W2D2gsqte6Z-zqfNw9k_z2lDWDaMx3KjI2JYW_Ge1EteBk24lvBTMWCn-WIIUKr_n9BJTxjYlMO0lhPopwtZ_9BmGlk" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-[10px] font-bold tracking-wider">
              FINTECH
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-white font-label-sm text-[11px] backdrop-blur-sm">
              10 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-label-sm text-label-sm text-secondary font-semibold">Business &amp; Finance</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-bold">
<span className="material-symbols-outlined text-[15px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (1,740)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-2 group-hover:text-secondary transition-colors">
                Python for Algorithmic Trading &amp; Quant
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Build backtesting engines, statistical arbitrage strategies, and order routing systems with Quant Analyst Priya Sharma.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">$79</span>
<span className="font-label-sm text-[11px] text-outline line-through">$149</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-medium">All Levels</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md text-center transition-colors shadow-sm ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  );
});

export const CardCloudNative = memo(function CardCloudNative({ id, enrolled, onPreview, onEnroll, theme }) {
  return theme === 'dark' ? (
<div className="h-full group rounded-3xl bg-surface-container border border-outline-variant/70 shadow-lg hover:border-primary/60 transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-black">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" data-alt="Cloud native server clusters and Kubernetes container topology diagram visual rendered in clean ultramarine and slate corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn-5V72nvXBPpDC470De92KfLQd57dcgiGF-iYj8f5drqqoG2zy3zto57gQLeFyDHZrko289Jvs7-UDa_DcakVCxk3Ts3Zd73nzLBwKifuP54bgxxRc8c3i_sm67mCWQiJ1MbTGebDxYKxgckOAg4Cwt_11v6FpaWH1d5w_2Q8vh1ALyCDj8RpfAjNN2pEYWHQVMArPcIfN52T9t88NbcRrYiXhDJWd09DGV7gAOw" />
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white font-label-sm text-[11px] backdrop-blur-sm border border-white/10">
              14 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-outline">
<span className="font-label-sm text-label-sm text-indigo-400 font-semibold">Tech &amp; AI</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-white font-bold">
<span className="material-symbols-outlined text-[15px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (3,120)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold mt-2 group-hover:text-indigo-300 transition-colors">
                Full-Stack Cloud Native (Go &amp; Kubernetes)
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Distributed microservices architecture, gRPC pipelines, and cloud infra scaling with Staff Eng Alex Rivera.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2 border-t border-outline-variant/40">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-white">$99</span>
<span className="font-label-sm text-[11px] text-outline line-through">$199</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant font-label-sm text-[11px] font-medium">Advanced</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container-high text-white font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md text-center transition-colors shadow-md shadow-primary/20 ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  ) : (
<div className="h-full group rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Cloud native server clusters and Kubernetes container topology diagram visual rendered in clean ultramarine and slate corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn-5V72nvXBPpDC470De92KfLQd57dcgiGF-iYj8f5drqqoG2zy3zto57gQLeFyDHZrko289Jvs7-UDa_DcakVCxk3Ts3Zd73nzLBwKifuP54bgxxRc8c3i_sm67mCWQiJ1MbTGebDxYKxgckOAg4Cwt_11v6FpaWH1d5w_2Q8vh1ALyCDj8RpfAjNN2pEYWHQVMArPcIfN52T9t88NbcRrYiXhDJWd09DGV7gAOw" />
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-white font-label-sm text-[11px] backdrop-blur-sm">
              14 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-label-sm text-label-sm text-secondary font-semibold">Tech &amp; AI</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-bold">
<span className="material-symbols-outlined text-[15px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (3,120)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-2 group-hover:text-secondary transition-colors">
                Full-Stack Cloud Native (Go &amp; Kubernetes)
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Distributed microservices architecture, gRPC pipelines, and cloud infra scaling with Staff Eng Alex Rivera.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">$99</span>
<span className="font-label-sm text-[11px] text-outline line-through">$199</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-medium">Advanced</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md text-center transition-colors shadow-sm ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  );
});

export const CardPM = memo(function CardPM({ id, enrolled, onPreview, onEnroll, theme }) {
  return theme === 'dark' ? (
<div className="h-full group rounded-3xl bg-surface-container border border-outline-variant/70 shadow-lg hover:border-primary/60 transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-black">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" data-alt="Strategic growth dashboard showing user engagement cohorts and product metrics charts alongside business product roadmaps." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfXPXwby5o2oHuWDEaJai-bF6zCoamEHJK8D8iknpVMWL9t6l4k3OwjUYe9bP3SseJ0pLYQHKDGXC0xhGBzSqhpDkbM5d5DDIEzFEZVuNEVhjlTniYDRwXHfrkjQBLEg9QMdkIC1uIdICzy50ZQsoh2q30d-zENC_x-APtMKbNbiS2uRzKzly87rOV9Qvv6qWZzIqwWZ0FoztW6dzTV-hUXJLNEkRF3xXVA73H2xQ" />
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white font-label-sm text-[11px] backdrop-blur-sm border border-white/10">
              6 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-outline">
<span className="font-label-sm text-label-sm text-indigo-400 font-semibold">Business &amp; Leadership</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-white font-bold">
<span className="material-symbols-outlined text-[15px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.7 (1,850)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold mt-2 group-hover:text-indigo-300 transition-colors">
                Product Management &amp; Strategic Growth
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Customer discovery, unit economics, PRD writing, and executive leadership by VP of Product David Kim.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2 border-t border-outline-variant/40">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-white">$69</span>
<span className="font-label-sm text-[11px] text-outline line-through">$120</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant font-label-sm text-[11px] font-medium">Beginner</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container-high text-white font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md text-center transition-colors shadow-md shadow-primary/20 ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  ) : (
<div className="h-full group rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Strategic growth dashboard showing user engagement cohorts and product metrics charts alongside business product roadmaps." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfXPXwby5o2oHuWDEaJai-bF6zCoamEHJK8D8iknpVMWL9t6l4k3OwjUYe9bP3SseJ0pLYQHKDGXC0xhGBzSqhpDkbM5d5DDIEzFEZVuNEVhjlTniYDRwXHfrkjQBLEg9QMdkIC1uIdICzy50ZQsoh2q30d-zENC_x-APtMKbNbiS2uRzKzly87rOV9Qvv6qWZzIqwWZ0FoztW6dzTV-hUXJLNEkRF3xXVA73H2xQ" />
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-white font-label-sm text-[11px] backdrop-blur-sm">
              6 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-label-sm text-label-sm text-secondary font-semibold">Business &amp; Leadership</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-bold">
<span className="material-symbols-outlined text-[15px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.7 (1,850)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-2 group-hover:text-secondary transition-colors">
                Product Management &amp; Strategic Growth
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                Customer discovery, unit economics, PRD writing, and executive leadership by VP of Product David Kim.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">$69</span>
<span className="font-label-sm text-[11px] text-outline line-through">$120</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-medium">Beginner</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md text-center transition-colors shadow-sm ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  );
});

export const CardMCAT = memo(function CardMCAT({ id, enrolled, onPreview, onEnroll, theme }) {
  return theme === 'dark' ? (
<div className="h-full group rounded-3xl bg-surface-container border border-outline-variant/70 shadow-lg hover:border-primary/60 transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-black">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" data-alt="Medical laboratory research environment with 3D DNA molecular helix structures and clinical diagnostic diagrams in crisp scientific blue lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0fYipscjUb6j4mLIP9VsyMVtBoDL6EXsO1JyOi00N-HPSeJFijZBCwaKgp204ZTBjdlWatoFDnJ57ZA07DJX1sOgW--gSQQq7CBprqyAl_X6KBs5cFgkelDNnPf6l1g1tFYSXpZjBin3oe_tsU28cJM2XbUwAWMPb9sYCLuiO7yRldGhGtv4RO36iTaxSgKZTQEc_kO967KlYX4xVP9rz5I7Cz6JSdNXXFIThqzc" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-indigo-500 text-white font-label-sm text-[10px] font-bold tracking-wider shadow">
              HIGH RATED
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white font-label-sm text-[11px] backdrop-blur-sm border border-white/10">
              16 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-outline">
<span className="font-label-sm text-label-sm text-indigo-400 font-semibold">Exam Prep &amp; Certs</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-white font-bold">
<span className="material-symbols-outlined text-[15px] text-amber-400" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (2,100)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-white font-bold mt-2 group-hover:text-indigo-300 transition-colors">
                Medical MCAT &amp; Science Mastery
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                High-yield biological systems, organic chemistry shortcuts, and diagnostic test simulation with Dr. Sarah Lin.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2 border-t border-outline-variant/40">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-white">$120</span>
<span className="font-label-sm text-[11px] text-outline line-through">$240</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant font-label-sm text-[11px] font-medium">Exam Prep</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container-high text-white font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-label-md text-label-md text-center transition-colors shadow-md shadow-primary/20 ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  ) : (
<div className="h-full group rounded-3xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
<div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Medical laboratory research environment with 3D DNA molecular helix structures and clinical diagnostic diagrams in crisp scientific blue lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0fYipscjUb6j4mLIP9VsyMVtBoDL6EXsO1JyOi00N-HPSeJFijZBCwaKgp204ZTBjdlWatoFDnJ57ZA07DJX1sOgW--gSQQq7CBprqyAl_X6KBs5cFgkelDNnPf6l1g1tFYSXpZjBin3oe_tsU28cJM2XbUwAWMPb9sYCLuiO7yRldGhGtv4RO36iTaxSgKZTQEc_kO967KlYX4xVP9rz5I7Cz6JSdNXXFIThqzc" />
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[10px] font-bold tracking-wider">
              HIGH RATED
            </span>
<span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-white font-label-sm text-[11px] backdrop-blur-sm">
              16 Weeks
            </span>
</div>
<div className="p-5 flex-1 flex flex-col justify-between gap-4">
<div>
<div className="flex items-center justify-between text-body-sm text-on-surface-variant">
<span className="font-label-sm text-label-sm text-secondary font-semibold">Exam Prep &amp; Certs</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-bold">
<span className="material-symbols-outlined text-[15px] text-tertiary-container" style={{fontVariationSettings: "\"FILL\" 1"}}>star</span>
                  4.9 (2,100)
                </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-2 group-hover:text-secondary transition-colors">
                Medical MCAT &amp; Science Mastery
              </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                High-yield biological systems, organic chemistry shortcuts, and diagnostic test simulation with Dr. Sarah Lin.
              </p>
</div>
<div>
<div className="flex items-center justify-between pt-3 pb-2">
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm font-bold text-on-surface">$120</span>
<span className="font-label-sm text-[11px] text-outline line-through">$240</span>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[11px] font-medium">Exam Prep</span>
</div>
<div className="grid grid-cols-2 gap-2 mt-2">
<button onClick={() => onPreview(id)} className="py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">
                  Quick Preview
                </button>
<button onClick={() => onEnroll(id)} className={`py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md text-center transition-colors shadow-sm ${enrolled ? "!bg-[#10B981] !text-white hover:!bg-[#059669]" : ""}`}>
                  {enrolled ? "Enrolled ✓" : "Enroll Now"}
                </button>
</div>
</div>
</div>
</div>
  );
});
