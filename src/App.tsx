// import Lanyard from "./components/Lanyard";
// import GooeyNav from "./components/GooeyNav";
// import Folder from "./components/Folder";
// import Plasma from "./components/Plasma";
// import HalftoneReveal from "./components/HalftoneReveal";
// import MaskedHeading from "./components/MaskedHeading";
// import { SkillsOrbit } from "./components/SkillsOrbit";

// const navItems = [
//   { label: "Home", href: "#home" },
//   { label: "About", href: "#about" },
//   { label: "Skills", href: "#skills" },
//   { label: "Projects", href: "#projects" },
//   { label: "Contact", href: "#contact" },
// ];

// const projectItems = [
//   {
//     title: "Gadgetku-ID",
//     description:
//       "A gadget e-commerce application with product management and checkout features.",
//     image: "/images/gadgetku.png",
//     alt: "Gadgetku-ID project",
//   },
//   {
//     title: "Waste Detection",
//     description:
//       "An object detection system for classifying organic and inorganic waste using YOLO.",
//     image: "/images/waste-detection.png",
//     alt: "Waste detection project",
//   },
// ];

// const certificateItems = [
//   {
//     title: "Certificate 1",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate1.jpeg",
//     pdf: "/images/Fauzi Ibnu Rahmadhan E-Certificate Peserta.pdf",
//     alt: "Certificate 1",
//   },
//   {
//     title: "Certificate 2",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate2.jpeg",
//     alt: "Certificate 2",
//   },
//   {
//     title: "Certificate 3",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate3.jpeg",
//     alt: "Certificate 3",
//   },
//   {
//     title: "Certificate 4",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate4.jpeg",
//     alt: "Certificate 4",
//   },
//   {
//     title: "Certificate 5",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate5.jpeg",
//     alt: "Certificate 5",
//   },
//   {
//     title: "Certificate 6",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate6.jpeg",
//     alt: "Certificate 6",
//   },
// ];

// function App() {
//   return (
//     <main className="relative min-h-screen w-full overflow-x-hidden bg-[#08080c] text-white">

//       {/* Plasma Background */}
//       <div className="pointer-events-none fixed inset-0 z-0">
//         <Plasma
//           color="#a6a3b8"
//           speed={1}
//           direction="forward"
//           scale={1}
//           twist={1}
//           softness={0.5}
//           shine={1}
//           mouseInteractive
//           wave={1}
//           brightness={1}
//           grain={0.04}
//           quality={0.75}
//           fade={0}
//           opacity={1}
//           intro
//           lightMode
//         />
//       </div>

//       {/* Navbar */}
//       <nav className="fixed left-1/2 top-6 z-50 -translate-x-1/2">
//         <GooeyNav items={navItems} theme="dark" size="md" frame />
//       </nav>

//       {/* HOME */}
//       <section
//         id="home"
//         className="relative z-10 flex min-h-screen w-full items-center px-6 py-24 md:px-16 lg:px-24"
//       >
//         <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 md:grid-cols-2">

//           <div>
//             <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
//               Welcome to my portfolio
//             </p>

//             <div className="my-5 w-full">
//               <MaskedHeading
//                 text="Hello, I'm Ibnu."
//                 mediaType="image"
//                 src="/images/fotoibnu.jpeg"
//                 fillScale={1.25}
//                 parallax={26}
//                 reveal="scale"
//                 trigger="view"
//                 spotlight={false}
//                 spotlightRadius={180}
//                 outline={false}
//                 duration={1.1}
//                 stagger={0.09}
//                 drift={18}
//                 hoverZoom={0}
//                 align="left"
//                 brightness={1}
//                 saturation={1}
//                 grayscale={false}
//                 outlineWidth={1}
//                 weight={700}
//                 tracking={-0.03}
//                 lineHeight={1.06}
//                 textScale={0.115}
//               />
//             </div>

//             <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300">
//               I'm a developer who enjoys building modern,
//               interactive, and user-friendly digital experiences.
//             </p>

//             <a
//               href="#about"
//               className="mt-8 inline-flex rounded-full bg-purple-600 px-7 py-3 font-medium transition hover:bg-purple-500"
//             >
//               Explore My Work →
//             </a>
//           </div>

//           <div className="relative h-[500px] w-full md:h-[650px]">
//             <Lanyard
//               frontImage="/images/fotoibnu.jpeg"
//               imageFit="contain"
//               orientation="portrait"
//               finish="glossy"
//               interactive
//               intro
//               className="h-full w-full"
//             />
//           </div>

//         </div>
//       </section>

//       {/* ABOUT ME + CERTIFICATES */}
//       <section
//         id="about"
//         className="relative z-10 w-full px-6 py-32 md:px-16 lg:px-24"
//       >
//         <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-20">

//           {/* About Me */}
//           <div className="grid items-center gap-12 md:grid-cols-2">

//             <div className="w-full">
//               <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
//                 Get to know me
//               </p>

//               <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-2xl shadow-purple-950/20 backdrop-blur-sm md:h-[520px]">
//                 <HalftoneReveal
//                   src="/images/fotoibnu.jpeg"
//                   mode="mono"
//                   shape="dot"
//                   cellSize={6}
//                   angle={45}
//                   inkColor="#120f17"
//                   paperColor="#ffffff"
//                   revealRadius={160}
//                   dotScale={1}
//                   contrast={1.1}
//                   brightness={0}
//                   invert={false}
//                   roughness={0}
//                   misregistration={0}
//                   fit="contain"
//                   accentColor="#ff4f2a"
//                   softness={0.6}
//                   linger={1.2}
//                   reverse={false}
//                   wander={false}
//                   clickBurst
//                   intro
//                 />
//               </div>
//             </div>

//             <div className="rounded-2xl border border-white/10 bg-black/40 p-8 shadow-2xl shadow-purple-950/10 backdrop-blur-md md:p-10">
//               <h2 className="mb-6 text-4xl font-bold md:text-5xl">
//                 About<span className="text-purple-500"> Me.</span>
//               </h2>

//               <p className="text-lg leading-relaxed text-gray-200">
//                 Hello! I'm Ibnu, a developer who enjoys creating digital
//                 experiences through code and technology.
//               </p>

//               <p className="mt-5 leading-relaxed text-gray-300">
//                 I have an interest in web development, especially building
//                 modern, functional, and user-friendly applications.
//                 I enjoy exploring new technologies, solving problems,
//                 and continuously improving my development skills.
//               </p>

//               <p className="mt-5 leading-relaxed text-gray-300">
//                 My goal is to turn ideas into useful digital products
//                 while continuing to grow as a developer.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">
//                 <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
//                   Web Development
//                 </span>

//                 <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
//                   Problem Solving
//                 </span>

//                 <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
//                   Continuous Learning
//                 </span>
//               </div>
//             </div>

//           </div>

//           {/* Certificates Folder inside About Me */}
//           <div className="flex flex-col items-center">
//             <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
//               My achievements
//             </p>

//             <h3 className="text-center text-4xl font-bold md:text-5xl">
//               My <span className="text-purple-500">Certificates.</span>
//             </h3>

//             <p className="mt-5 max-w-xl text-center leading-relaxed text-gray-300">
//               A collection of certificates and achievements
//               from my learning journey.
//             </p>

//             <div className="mt-12 flex w-full justify-center">
//               <Folder
//                 items={certificateItems}
//                 label="My Certificates"
//                 mode="flap"
//                 variant="glass"
//                 theme="dark"
//                 size={2}
//                 openOn="click"
//                 draggable={false}
//                 intro
//               />
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* SKILLS */}
//      <section
//   id="skills"
//   className="relative z-10 min-h-screen w-full px-6 py-32 md:px-16"
// >
//   <div className="flex flex-col items-center">
//   <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
//     What I can do
//   </p>

//   <h3 className="text-center text-4xl font-bold md:text-5xl">
//     My <span className="text-purple-500">Skills.</span>
//   </h3>

//   <p className="mt-5 max-w-xl text-center leading-relaxed text-gray-300">
//     Technologies and tools I use to build modern web applications
//     and develop creative digital solutions.
//   </p>
//    <div className="mt-12 flex w-full justify-center">
//   <div className="relative h-[600px] w-full max-w-[700px]">
//     <SkillsOrbit />
//   </div>
// </div>
//         </div>
//       </section>
     

//       {/* MY PROJECTS */}
//       <section
//         id="projects"
//         className="relative z-10 w-full px-6 py-32 md:px-16"
//       >
//         <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center">

//           <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
//             Explore my work
//           </p>

//           <h2 className="text-center text-4xl font-bold md:text-5xl">
//             My <span className="text-purple-500">Projects.</span>
//           </h2>

//           <p className="mt-5 max-w-xl text-center leading-relaxed text-gray-300">
//             Here are some projects I have worked on.
//             Open the folder to explore my work.
//           </p>

//           <div className="mt-12 flex w-full justify-center">
//             <Folder
//               items={projectItems}
//               label="My Projects"
//               mode="flap"
//               variant="glass"
//               theme="dark"
//               size={1}
//               openOn="click"
//               draggable={false}
//               intro
//             />
//           </div>

//         </div>
//       </section>

//       {/* CONTACT */}
//       <section
//         id="contact"
//         className="relative z-10 flex min-h-screen w-full flex-col px-6 py-32 md:px-16"
//       >
//         <div className="mx-auto w-full max-w-[1400px]">
//           <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-purple-400">
//             Get in touch
//           </p>

//           <h2 className="text-5xl font-bold">
//             Contact <span className="text-purple-500">Me.</span>
//           </h2>
//         </div>
//       </section>

//     </main>
//   );
// }

// export default App;








// import Lanyard from "./components/Lanyard";
// import GooeyNav from "./components/GooeyNav";
// import Folder from "./components/Folder";
// import Plasma from "./components/Plasma";
// import HalftoneReveal from "./components/HalftoneReveal";
// import { SkillsOrbit } from "./components/SkillsOrbit";
// import ProjectsCarousel from "./components/ProjectsCarousel/ProjectsCarousel";
// import TechText from "./components/TechText";

// import {
//   Mail,
//   MessageCircle,
//   Code2,
//   ArrowUpRight,
// } from "lucide-react";

// import ScrollReveal from "./components/ScrollReveal";

// const navItems = [
//   { label: "Home", href: "#home" },
//   { label: "About", href: "#about" },
//   { label: "Skills", href: "#skills" },
//   { label: "Projects", href: "#projects" },
//   { label: "Contact", href: "#contact" },
// ];

// const certificateItems = [
//   {
//     title: "Certificate 1",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate1.jpeg",
//     pdf: "/images/Fauzi Ibnu Rahmadhan E-Certificate Peserta.pdf",
//     alt: "Certificate 1",
//   },
//   {
//     title: "Certificate 2",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate2.jpeg",
//     alt: "Certificate 2",
//   },
//   {
//     title: "Certificate 3",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate3.jpeg",
//     alt: "Certificate 3",
//   },
//   {
//     title: "Certificate 4",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate4.jpeg",
//     alt: "Certificate 4",
//   },
//   {
//     title: "Certificate 5",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate5.jpeg",
//     alt: "Certificate 5",
//   },
//   {
//     title: "Certificate 6",
//     description: "Add your certificate name and description here.",
//     image: "/images/certificate6.jpeg",
//     alt: "Certificate 6",
//   },
// ];

// function App() {
//   return (
//     <main className="relative min-h-screen w-full overflow-x-hidden bg-[#08080c] text-white">

//       {/* PLASMA BACKGROUND */}
//       <div className="pointer-events-none fixed inset-0 z-0">
//         <Plasma
//           color="#a6a3b8"
//           speed={1}
//           direction="forward"
//           scale={1}
//           twist={1}
//           softness={0.5}
//           shine={1}
//           mouseInteractive
//           wave={1}
//           brightness={1}
//           grain={0.04}
//           quality={0.75}
//           fade={0}
//           opacity={1}
//           intro
//           lightMode
//         />
//       </div>

//       {/* NAVBAR */}
//       <nav className="fixed left-1/2 top-3 z-50 w-[calc(100%-24px)] -translate-x-1/2 md:top-6 md:w-auto">
//         <GooeyNav items={navItems} theme="dark" size="md" frame />
//       </nav>

//       {/* HOME */}
//       <section
//         id="home"
//         className="relative z-10 flex min-h-screen w-full items-center px-5 py-24 sm:px-8 md:px-16 md:py-28 lg:px-24"
//       >
//         <div className="mx-auto grid w-full max-w-[1600px] items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">

//           {/* INTRODUCTION */}
//           <div className="min-w-0">
//             <ScrollReveal>
//               <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
//                 Welcome to my portfolio
//               </p>
//             </ScrollReveal>

//             {/* TECH TEXT - ANIMASI ASLI */}
//             <div className="my-0 w-full min-w-0">
//               <div
//                 className="relative flex w-full items-center justify-start"
//                 style={{ height: "100px" }}
//               >
//                <TechText
//   className="-ml-10"
//                   text="Hello, I'm Ibnu."
//                   fontWeight={700}
//                   fontSize={80}
//                   reveal="letter"
//                   dashLength={4}
//                   dashGap={2}
//                   specks={15}
//                   intro="assemble"
//                   introDuration={2}
//                   clickKick
//                   guides={false}
//                   fontFamily=""
//                   letterSpacing={-0.05}
//                   accentColor="#a855f7"
//                   reach={200}
//                   softness={0.7}
//                   lineStyle="dashed"
//                   strokeWidth={1.5}
//                   speed={1}
//                   bounce={0.4}
//                   selection
//                   labels
//                   color="currentColor"
//                   align="left"
//                   draggable
//                   sweep
//                 />
//               </div>
//             </div>

//             <ScrollReveal delay={0.15}>
//               <p className="mt-1 max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg">
//                 Saya adalah seorang developer yang senang membangun pengalaman digital modern, interaktif, dan mudah digunakan oleh pengguna.
//               </p>

//               <a
//                 href="#about"
//                 className="mt-5 inline-flex rounded-full bg-purple-600 px-7 py-3 font-medium transition hover:bg-purple-500"
//               >
//                 Explore My Work →
//               </a>
//             </ScrollReveal>
//           </div>

//           {/* LANYARD - ANIMASI ASLI */}
//           <div className="relative h-[380px] w-full sm:h-[450px] md:h-[550px] lg:h-[650px]">
//             <Lanyard
//               frontImage="/images/FotoGanteng.jpeg"
//               imageFit="cover"
//               orientation="portrait"
//               finish="glossy"
//               interactive
//               intro
//               className="h-full w-full"
//             />
//           </div>

//         </div>
//       </section>

//       {/* ABOUT ME + CERTIFICATES */}
//       <section
//         id="about"
//         className="relative z-10 w-full px-5 py-24 sm:px-8 sm:py-28 md:px-16 md:py-32 lg:px-24"
//       >
//         <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 md:gap-20">

//           {/* ABOUT ME */}
//           <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-2">

//             {/* ABOUT IMAGE - ANIMASI ASLI */}
//             <div className="w-full min-w-0">
//               <ScrollReveal>
//                 <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
//                   Get to know me
//                 </p>
//               </ScrollReveal>

//               <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-2xl shadow-purple-950/20 backdrop-blur-sm sm:h-[420px] md:h-[520px]">
//                 <HalftoneReveal
//                   src="/images/fotoibnu.jpeg"
//                   mode="mono"
//                   shape="dot"
//                   cellSize={6}
//                   angle={45}
//                   inkColor="#120f17"
//                   paperColor="#ffffff"
//                   revealRadius={160}
//                   dotScale={1}
//                   contrast={1.1}
//                   brightness={0}
//                   invert={false}
//                   roughness={0}
//                   misregistration={0}
//                   fit="contain"
//                   accentColor="#ff4f2a"
//                   softness={0.6}
//                   linger={1.2}
//                   reverse={false}
//                   wander={false}
//                   clickBurst
//                   intro
//                 />
//               </div>
//             </div>

//             {/* ABOUT DESCRIPTION */}
//             <ScrollReveal delay={0.15}>
//               <div className="rounded-2xl border border-white/10 bg-black/40 p-6 shadow-2xl shadow-purple-950/10 backdrop-blur-md sm:p-8 md:p-10">
//                 <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
//                   About<span className="text-purple-500"> Me.</span>
//                 </h2>

//                 <p className="text-base leading-relaxed text-gray-200 sm:text-lg">
//                   Halo! Saya Ibnu, seorang Web Developer yang bersemangat dalam membangun website modern, interaktif, dan inovatif dengan memanfaatkan teknologi terkini untuk menghadirkan pengalaman digital yang menarik dan nyaman bagi pengguna.
//                 </p>

//                 <p className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base">
//                  Saya merupakan lulusan S1 Informatika yang memiliki ketertarikan dalam bidang pengembangan web dan teknologi. Saya senang mempelajari hal-hal baru, mengeksplorasi ide, serta mengembangkan solusi digital yang kreatif dan bermanfaat. Melalui berbagai proyek yang telah saya kerjakan, saya terus berusaha meningkatkan kemampuan, memperluas pengalaman, dan mengembangkan diri menjadi seorang developer yang lebih baik.
//                 </p>

//                 <p className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base">
//                  Tujuan saya adalah mengubah ide menjadi pengalaman digital yang bermakna sambil terus berkembang dan meningkatkan kemampuan sebagai seorang developer.
//                 </p>

//                 <div className="mt-8 flex flex-wrap gap-3">
//                   <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 sm:text-sm">
//                     Web Development
//                   </span>

//                   <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 sm:text-sm">
//                     Problem Solving
//                   </span>

//                   <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 sm:text-sm">
//                     Continuous Learning
//                   </span>
//                 </div>
//               </div>
//             </ScrollReveal>

//           </div>

//           {/* CERTIFICATES */}
//           <div className="flex flex-col items-center text-center">
//             <ScrollReveal>
//               <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
//                 My achievements
//               </p>

//               <h3 className="text-center text-3xl font-bold sm:text-4xl md:text-5xl">
//                 My <span className="text-purple-500">Certificates.</span>
//               </h3>

//               <p className="mt-5 max-w-xl text-center text-sm leading-relaxed text-gray-300 sm:text-base">
//                 Kumpulan sertifikat dan pencapaian dari perjalanan belajar saya.
//               </p>
//             </ScrollReveal>

//             {/* FOLDER - ANIMASI ASLI */}
//             <div className="mt-8 flex w-full justify-center sm:mt-12">
//               <Folder
//                 items={certificateItems}
//                 label="My Certificates"
//                 mode="flap"
//                 variant="glass"
//                 theme="dark"
//                 size={2}
//                 openOn="click"
//                 draggable={false}
//                 intro
//               />
//             </div>

//           </div>

//         </div>
//       </section>

//       {/* SKILLS */}
//       <section
//         id="skills"
//         className="relative z-10 min-h-screen w-full px-5 py-24 sm:px-8 sm:py-28 md:px-16 md:py-32"
//       >
//         <div className="flex flex-col items-center justify-center text-center">

//           <ScrollReveal>
//             <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-purple-400 sm:text-base sm:tracking-[0.3em]">
//               What I can do
//             </p>

//             <h3 className="text-center text-4xl font-bold sm:text-5xl md:text-6xl">
//               My <span className="text-purple-500">Skills.</span>
//             </h3>

//             <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
//               Teknologi dan alat yang saya gunakan untuk membangun aplikasi web modern serta mengembangkan solusi digital yang kreatif.
//             </p>
//           </ScrollReveal>

//           {/* SKILLS ORBIT - ANIMASI ASLI */}
//           <div className="mt-8 flex w-full justify-center sm:mt-12">
//             <div className="relative h-[420px] w-full max-w-[700px] sm:h-[520px] md:h-[600px]">
//               <SkillsOrbit />
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* MY PROJECTS */}
//       <section
//   id="projects"
//   className="relative z-10 w-full px-5 pt-12 pb-24 sm:px-8 sm:pt-16 sm:pb-28 md:px-16 md:pt-20 md:pb-32"
// >
//         <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">

//           <ScrollReveal>
//             <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-purple-400 sm:text-base sm:tracking-[0.3em]">
//               Explore my work
//             </p>

//             <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
//               My <span className="text-purple-500">Projects.</span>
//             </h2>

//             <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
//               Here are some projects I have worked on.
//               Open the folder to explore my work.
//             </p>
//           </ScrollReveal>

//           {/* PROJECTS CAROUSEL - ANIMASI ASLI */}
//           <div className="mt-12 w-full">
//             <ProjectsCarousel />
//           </div>

//         </div>
//       </section>

//       {/* CONTACT */}
//       <section
//         id="contact"
//         className="relative z-10 w-full px-5 py-24 sm:px-8 sm:py-28 md:px-16 md:py-32"
//       >
//         <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">

//           {/* CONTACT HEADING */}
//           <ScrollReveal>
//             <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-purple-400 sm:text-base sm:tracking-[0.3em]">
//               Get in touch
//             </p>

//             <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
//               Contact <span className="text-purple-500">Me.</span>
//             </h2>

//             <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
//               Have a project in mind or just want to say hello?
//               Feel free to reach out. I'm always open to discussing
//               new projects and creative ideas.
//             </p>
//           </ScrollReveal>

//           {/* CONTACT CARDS */}
//           <div className="mt-14 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

//             {/* EMAIL */}
//             <ScrollReveal delay={0.1}>
//               <a
//                 href="mailto:fauziibnuu35@gmail.com"
//                 className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/60 hover:bg-purple-500/[0.07] hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)]"
//               >
//                 <div className="mb-8 flex items-center justify-between">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white">
//                     <Mail size={27} />
//                   </div>

//                   <ArrowUpRight
//                     size={22}
//                     className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
//                   />
//                 </div>

//                 <h3 className="text-xl font-semibold text-white">
//                   Email
//                 </h3>

//                 <p className="mt-3 text-sm leading-relaxed text-gray-400">
//                   Send me an email for collaboration, questions, or project inquiries.
//                 </p>

//                 <p className="mt-6 text-sm font-medium text-purple-400">
//                   Get in touch →
//                 </p>
//               </a>
//             </ScrollReveal>

//             {/* WHATSAPP */}
//             <ScrollReveal delay={0.2}>
//               <a
//                 href="https://wa.me/62859155116326"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/60 hover:bg-purple-500/[0.07] hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)]"
//               >
//                 <div className="mb-8 flex items-center justify-between">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white">
//                     <MessageCircle size={27} />
//                   </div>

//                   <ArrowUpRight
//                     size={22}
//                     className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
//                   />
//                 </div>

//                 <h3 className="text-xl font-semibold text-white">
//                   WhatsApp
//                 </h3>

//                 <p className="mt-3 text-sm leading-relaxed text-gray-400">
//                   Contact me directly through WhatsApp for a faster conversation.
//                 </p>

//                 <p className="mt-6 text-sm font-medium text-purple-400">
//                   Chat with me →
//                 </p>
//               </a>
//             </ScrollReveal>

//             {/* GITHUB */}
//             <ScrollReveal delay={0.3}>
//               <a
//                 href="https://github.com/fIbnuco"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/60 hover:bg-purple-500/[0.07] hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)]"
//               >
//                 <div className="mb-8 flex items-center justify-between">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white">
//                     <Code2 size={27} />
//                   </div>

//                   <ArrowUpRight
//                     size={22}
//                     className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
//                   />
//                 </div>

//                 <h3 className="text-xl font-semibold text-white">
//                   GitHub
//                 </h3>

//                 <p className="mt-3 text-sm leading-relaxed text-gray-400">
//                   Explore my repositories, projects, and development journey.
//                 </p>

//                 <p className="mt-6 text-sm font-medium text-purple-400">
//                   Visit my GitHub →
//                 </p>
//               </a>
//             </ScrollReveal>

//           </div>
//         </div>
//       </section>

//     </main>
//   );
// }

// export default App;









import { useEffect, useState, type CSSProperties } from "react";

import Lanyard from "./components/Lanyard";
import GooeyNav from "./components/GooeyNav";
import Folder from "./components/Folder";
import Plasma from "./components/Plasma";
import HalftoneReveal from "./components/HalftoneReveal";
import { SkillsOrbit } from "./components/SkillsOrbit";
import ProjectsCarousel from "./components/ProjectsCarousel/ProjectsCarousel";
import TechText from "./components/TechText";
import ScrollReveal from "./components/ScrollReveal";

import {
  Mail,
  MessageCircle,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const certificateItems = [
  {
    title: "Certificate 1",
    description: "Add your certificate name and description here.",
    image: "/images/certificate1.jpeg",
    pdf: "/images/Fauzi Ibnu Rahmadhan E-Certificate Peserta.pdf",
    alt: "Certificate 1",
  },
  {
    title: "Certificate 2",
    description: "Add your certificate name and description here.",
    image: "/images/certificate2.jpeg",
    alt: "Certificate 2",
  },
  {
    title: "Certificate 3",
    description: "Add your certificate name and description here.",
    image: "/images/certificate3.jpeg",
    alt: "Certificate 3",
  },
  {
    title: "Certificate 4",
    description: "Add your certificate name and description here.",
    image: "/images/certificate4.jpeg",
    alt: "Certificate 4",
  },
  {
    title: "Certificate 5",
    description: "Add your certificate name and description here.",
    image: "/images/certificate5.jpeg",
    alt: "Certificate 5",
  },
  {
    title: "Certificate 6",
    description: "Add your certificate name and description here.",
    image: "/images/certificate6.jpeg",
    alt: "Certificate 6",
  },
];

function App() {
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = screenWidth < 640;
  const isTablet = screenWidth >= 640 && screenWidth < 1024;
  const certificateFolderSize = isMobile
    ? Math.max(0.85, Math.min(1.2, (screenWidth * 0.62) / 224))
    : 2;

  const heroFont = isMobile ? 36 : isTablet ? 56 : 80;
  const heroHeight = isMobile ? 60 : isTablet ? 80 : 100;

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#08080c] text-white">

      {/* PLASMA BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Plasma
          color="#a6a3b8"
          speed={1}
          direction="forward"
          scale={1}
          twist={1}
          softness={0.5}
          shine={1}
          mouseInteractive={!isMobile}
          wave={1}
          brightness={1}
          grain={0.04}
          quality={isMobile ? 0.4 : 0.75}
          fade={0}
          opacity={1}
          intro
          lightMode
        />
      </div>

      {/* NAVBAR */}
      <nav className="fixed left-1/2 top-3 z-50 w-max max-w-[calc(100%-16px)] -translate-x-1/2 md:top-6 md:w-auto">
  <GooeyNav
    items={navItems}
    theme="dark"
    size="sm"
    frame
    style={
      screenWidth < 356
        ? ({ "--gn-x": "9px", "--gn-gap": "1px" } as CSSProperties)
        : undefined
    }
  />
</nav>

      {/* HOME */}
      <section
        id="home"
        className="relative z-10 flex min-h-[100svh] w-full items-center px-5 py-24 sm:px-8 md:px-16 md:py-28 lg:px-24"
      >
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">

          {/* INTRODUCTION */}
          <div className="min-w-0">
            <ScrollReveal>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
                Welcome to my portfolio
              </p>
            </ScrollReveal>

            {/* TECH TEXT */}
            <div className="my-0 w-full min-w-0">
              <div
                className="relative flex w-full min-w-0 items-center justify-start overflow-hidden"
                style={{ height: `${heroHeight}px` }}
              >
                <TechText
                  key={heroFont}
                  className="md:-ml-10"
                  text="Hello, I'm Ibnu."
                  fontWeight={700}
                  fontSize={heroFont}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="assemble"
                  introDuration={2}
                  clickKick
                  guides={false}
                  fontFamily=""
                  letterSpacing={-0.05}
                  accentColor="#a855f7"
                  reach={isMobile ? 100 : 200}
                  softness={0.7}
                  lineStyle="dashed"
                  strokeWidth={1.5}
                  speed={1}
                  bounce={0.4}
                  selection
                  labels
                  color="currentColor"
                  align="left"
                  draggable
                  sweep
                />
              </div>
            </div>

            <ScrollReveal delay={0.15}>
              <p className="mt-1 max-w-lg break-words text-base leading-relaxed text-gray-300 sm:text-lg">
                Saya adalah seorang developer yang senang membangun pengalaman digital modern, interaktif, dan mudah digunakan oleh pengguna.
              </p>

              <a
                href="#about"
                className="mt-5 inline-flex rounded-full bg-purple-600 px-7 py-3 font-medium transition hover:bg-purple-500"
              >
                Explore My Work →
              </a>
            </ScrollReveal>
          </div>

          {/* LANYARD */}
          <div
            className="relative h-[340px] w-full sm:h-[450px] md:h-[550px] lg:h-[650px]"
            style={{ touchAction: "pan-y" }}
          >
            <Lanyard
              frontImage="/images/FotoGanteng.jpeg"
              imageFit="cover"
              orientation="portrait"
              finish="glossy"
              size={0.44}
              interactive
              intro
              className="h-full w-full -translate-x-6 -translate-y-4 sm:-translate-x-8 sm:-translate-y-6 md:-translate-x-10 md:-translate-y-8 lg:-translate-x-14 lg:-translate-y-10"
            />
          </div>

        </div>
      </section>

      {/* ABOUT ME + CERTIFICATES */}
      <section
        id="about"
        className="relative z-10 w-full px-5 py-20 sm:px-8 sm:py-28 md:px-16 md:py-32 lg:px-24"
      >
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 md:gap-20">

          {/* ABOUT ME */}
          <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-2">

            {/* ABOUT IMAGE */}
            <div className="w-full min-w-0">
              <ScrollReveal>
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
                  Get to know me
                </p>
              </ScrollReveal>

              <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-2xl shadow-purple-950/20 backdrop-blur-sm sm:h-[420px] md:h-[520px]">
                <HalftoneReveal
                  src="/images/fotoibnu.jpeg"
                  mode="mono"
                  shape="dot"
                  cellSize={6}
                  angle={45}
                  inkColor="#120f17"
                  paperColor="#ffffff"
                  revealRadius={160}
                  dotScale={1}
                  contrast={1.1}
                  brightness={0}
                  invert={false}
                  roughness={0}
                  misregistration={0}
                  fit="contain"
                  accentColor="#ff4f2a"
                  softness={0.6}
                  linger={1.2}
                  reverse={false}
                  wander={false}
                  clickBurst
                  intro
                />
              </div>
            </div>

            {/* ABOUT DESCRIPTION */}
            <ScrollReveal delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 shadow-2xl shadow-purple-950/10 backdrop-blur-md sm:p-8 md:p-10">
                <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
                  About<span className="text-purple-500"> Me.</span>
                </h2>

                <p className="text-base leading-relaxed text-gray-200 sm:text-lg">
                  Halo! Saya Ibnu, seorang Web Developer yang bersemangat dalam membangun website modern, interaktif, dan inovatif dengan memanfaatkan teknologi terkini untuk menghadirkan pengalaman digital yang menarik dan nyaman bagi pengguna.
                </p>

                <p className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base">
                  Saya merupakan lulusan S1 Informatika yang memiliki ketertarikan dalam bidang pengembangan web dan teknologi. Saya senang mempelajari hal-hal baru, mengeksplorasi ide, serta mengembangkan solusi digital yang kreatif dan bermanfaat. Melalui berbagai proyek yang telah saya kerjakan, saya terus berusaha meningkatkan kemampuan, memperluas pengalaman, dan mengembangkan diri menjadi seorang developer yang lebih baik.
                </p>

                <p className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base">
                  Tujuan saya adalah mengubah ide menjadi pengalaman digital yang bermakna sambil terus berkembang dan meningkatkan kemampuan sebagai seorang developer.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 sm:text-sm">
                    Web Development
                  </span>

                  <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 sm:text-sm">
                    Problem Solving
                  </span>

                  <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs text-purple-300 sm:text-sm">
                    Continuous Learning
                  </span>
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* CERTIFICATES */}
          <div className="flex flex-col items-center text-center">
            <ScrollReveal>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-purple-400 sm:text-sm sm:tracking-[0.3em]">
                My achievements
              </p>

              <h3 className="text-center text-3xl font-bold sm:text-4xl md:text-5xl">
                My <span className="text-purple-500">Certificates.</span>
              </h3>

              <p className="mt-5 max-w-xl text-center text-sm leading-relaxed text-gray-300 sm:text-base">
                Kumpulan sertifikat dan pencapaian dari perjalanan belajar saya.
              </p>
            </ScrollReveal>

            {/* FOLDER */}
            <div className="mt-8 flex w-full justify-center sm:mt-12">
              <Folder
                items={certificateItems}
                label="My Certificates"
                mode="flap"
                variant="glass"
                theme="dark"
                size={certificateFolderSize}
                openOn="click"
                draggable={false}
                intro
              />
            </div>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="relative z-10 w-full px-5 pt-20 pb-6 sm:px-8 sm:pt-28 sm:pb-8 md:px-16 md:pt-32 md:pb-10"
      >
        <div className="flex flex-col items-center justify-center text-center">

          <ScrollReveal>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-purple-400 sm:text-base sm:tracking-[0.3em]">
              What I can do
            </p>

            <h3 className="text-center text-4xl font-bold sm:text-5xl md:text-6xl">
              My <span className="text-purple-500">Skills.</span>
            </h3>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
              Teknologi dan alat yang saya gunakan untuk membangun aplikasi web modern serta mengembangkan solusi digital yang kreatif.
            </p>
          </ScrollReveal>

          {/* SKILLS ORBIT */}
          <div className="mt-8 flex w-full justify-center overflow-hidden sm:mt-12">
           <div className="relative h-[550px] w-full max-w-[700px] sm:h-[600px] md:h-[680px]">
              <SkillsOrbit />
            </div>
          </div>

        </div>
      </section>

      {/* MY PROJECTS */}
      <section
        id="projects"
        className="relative z-10 w-full px-5 pt-50 pb-24 sm:px-8 sm:pt-14 sm:pb-28 md:px-16 md:pt-16 md:pb-32"
      >
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">

          <ScrollReveal>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-purple-400 sm:text-base sm:tracking-[0.3em]">
              Explore my work
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
              My <span className="text-purple-500">Projects.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
              Here are some projects I have worked on.
              Open the folder to explore my work.
            </p>
          </ScrollReveal>

          {/* PROJECTS CAROUSEL */}
          <div className="mt-12 w-full min-w-0 overflow-hidden">
            <ProjectsCarousel />
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative z-10 w-full px-5 py-20 sm:px-8 sm:py-28 md:px-16 md:py-32"
      >
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">

          {/* CONTACT HEADING */}
          <ScrollReveal>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-purple-400 sm:text-base sm:tracking-[0.3em]">
              Get in touch
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
              Contact <span className="text-purple-500">Me.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
              Have a project in mind or just want to say hello?
              Feel free to reach out. I'm always open to discussing
              new projects and creative ideas.
            </p>
          </ScrollReveal>

          {/* CONTACT CARDS */}
          <div className="mt-14 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* EMAIL */}
            <ScrollReveal delay={0.1}>
              <a
                href="mailto:fauziibnuu35@gmail.com"
                className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/60 hover:bg-purple-500/[0.07] hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white">
                    <Mail size={27} />
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
                  />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  Email
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  Send me an email for collaboration, questions, or project inquiries.
                </p>

                <p className="mt-6 text-sm font-medium text-purple-400">
                  Get in touch →
                </p>
              </a>
            </ScrollReveal>

            {/* WHATSAPP */}
            <ScrollReveal delay={0.2}>
              <a
                href="https://wa.me/62859155116326"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/60 hover:bg-purple-500/[0.07] hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white">
                    <MessageCircle size={27} />
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
                  />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  WhatsApp
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  Contact me directly through WhatsApp for a faster conversation.
                </p>

                <p className="mt-6 text-sm font-medium text-purple-400">
                  Chat with me →
                </p>
              </a>
            </ScrollReveal>

            {/* GITHUB */}
            <ScrollReveal delay={0.3}>
              <a
                href="https://github.com/fIbnuco"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/60 hover:bg-purple-500/[0.07] hover:shadow-[0_15px_50px_rgba(168,85,247,0.12)]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white">
                    <Code2 size={27} />
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
                  />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  GitHub
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  Explore my repositories, projects, and development journey.
                </p>

                <p className="mt-6 text-sm font-medium text-purple-400">
                  Visit my GitHub →
                </p>
              </a>
            </ScrollReveal>

          </div>
        </div>
      </section>

    </main>
  );
}

export default App;
