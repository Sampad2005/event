// "use client";

// import Image from "next/image";
// import { useState } from "react";

// /* --------------------------- GALLERY DATA --------------------------- */
// const images = [
//   "/gallery/1.png",
//   "/gallery/1.png",
//   "/gallery/1.png",
//   "/gallery/1.png",
// ];

// export default function Gallery() {
//   const [index, setIndex] = useState(0);

//   return (
//     <section
//       id="gallery"
//       className="pt-12 pb-24 bg-black text-white scroll-mt-24"
//     >
//       <div className="max-w-6xl mx-auto px-6">

//         {/* ===================== TITLE ===================== */}
//         <div className="text-center mb-14">
//           <h2 className="text-4xl md:text-5xl font-extrabold">
//             Event <span className="text-orange-500">Gallery</span>
//           </h2>
//           <div className="mt-4 flex items-center justify-center gap-4">
//             <span className="h-px w-24 bg-white/20" />
//             <span className="h-2 w-6 rounded-full bg-orange-500" />
//             <span className="h-px w-24 bg-white/20" />
//           </div>
//         </div>

//         {/* ===================== IMAGE BOXES ===================== */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//           {images.map((src, i) => (
//             <div
//               key={i}
//               onClick={() => setIndex(i)}
//               className="cursor-pointer overflow-hidden rounded-2xl
//                          border border-white/10 bg-[#121826]
//                          hover:border-orange-500/40 transition"
//             >
//               <div className="relative aspect-[4/5]">
//                 <Image
//                   src={src}
//                   alt={`Event Gallery ${i + 1}`}
//                   fill
//                   className="object-cover hover:scale-105 transition duration-500"
//                 />
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* ===================== PREVIEW SLIDER ===================== */}
//         <div className="mt-20">
//           <div className="relative mx-auto max-w-4xl aspect-video rounded-3xl overflow-hidden
//                           border border-white/10 bg-[#121826]">
//             <Image
//               src={images[index]}
//               alt="Gallery Preview"
//               fill
//               priority
//               className="object-cover"
//             />
//           </div>

//           {/* Indicators */}
//           <div className="flex justify-center gap-2 mt-6">
//             {images.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setIndex(i)}
//                 className={`h-2 rounded-full transition-all duration-300 ${
//                   i === index
//                     ? "w-6 bg-orange-500"
//                     : "w-2 bg-white/40 hover:bg-white/70"
//                 }`}
//                 aria-label={`Go to image ${i + 1}`}
//               />
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }



// // "use client";
// // import Image from "next/image";

// // export default function Gallery() {
// //   return (
// //     <div className="p-20 bg-black">
// //       <Image
// //         src="/gallery/1.png"
// //         alt="Test"
// //         width={500}
// //         height={300}
// //       />
// //     </div>
// //   );
// // }
