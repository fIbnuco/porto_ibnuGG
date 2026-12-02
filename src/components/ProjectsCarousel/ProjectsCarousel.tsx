
// import { useRef, useState } from "react";
// import type { MouseEvent, TouchEvent } from "react";
// import "./ProjectsCarousel.css";

// type Project = {
//   title: string;
//   category: string;
//   year: string;
//   description: string;
//   image: string;
//   technologies: string[];
//   link: string;
// };

// const projects: Project[] = [
//   {
//     title: "GadgetKu ID",
//     category: "E-Commerce Website",
//     year: "2026",
//     description:
//       "A gadget e-commerce application with product management and checkout features.",
//     image: "/images/gadgetku.png",
//     technologies: ["React", "Vite", "Flask", "MySQL"],
//     link: "https://github.com/fIbnuco/gadgetku-id",
//   },
//   {
//     title: "Waste Detection",
//     category: "AI / Computer Vision",
//     year: "2026",
//     description:
//       "An object detection system for classifying organic and inorganic waste using YOLO.",
//     image: "/images/waste-detection.png",
//     technologies: ["Python", "YOLOv8n", "YOLOv9t", "Flask"],
//     link: "",
//   },
// ];

// export default function ProjectsCarousel() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const touchStartX = useRef<number | null>(null);

//   const total = projects.length;

//   // Mengambil proyek berdasarkan posisi kartu
//   const getProject = (offset: number) => {
//     return projects[(activeIndex + offset + total) % total];
//   };

//   // Navigasi ke proyek sebelumnya
//   const prev = () => {
//     setActiveIndex((current) => (current - 1 + total) % total);
//   };

//   // Navigasi ke proyek berikutnya
//   const next = () => {
//     setActiveIndex((current) => (current + 1) % total);
//   };

//   // Klik area kiri atau kanan di luar kartu aktif
//   const handleStageClick = (event: MouseEvent<HTMLDivElement>) => {
//     const stage = event.currentTarget;
//     const activeCard = stage.querySelector(".project-card.active");

//     if (!activeCard) return;

//     const stageRect = stage.getBoundingClientRect();
//     const activeRect = activeCard.getBoundingClientRect();

//     const clickX = event.clientX;
//     const clickY = event.clientY;

//     const isInsideActiveCard =
//       clickX >= activeRect.left &&
//       clickX <= activeRect.right &&
//       clickY >= activeRect.top &&
//       clickY <= activeRect.bottom;

//     // Jika klik pada kartu tengah, jangan pindah
//     if (isInsideActiveCard) return;

//     // Klik area kiri
//     if (clickX < stageRect.left + stageRect.width / 2) {
//       prev();
//     }
//     // Klik area kanan
//     else {
//       next();
//     }
//   };

//   // Swipe mulai
//   const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
//     touchStartX.current = event.touches[0].clientX;
//   };

//   // Swipe selesai
//   const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
//     if (touchStartX.current === null) return;

//     const difference =
//       event.changedTouches[0].clientX - touchStartX.current;

//     if (difference > 50) {
//       prev();
//     } else if (difference < -50) {
//       next();
//     }

//     touchStartX.current = null;
//   };

//   return (
//     <section className="projects-carousel">
//       <div
//         className="carousel-stage"
//         onClick={handleStageClick}
//         onTouchStart={handleTouchStart}
//         onTouchEnd={handleTouchEnd}
//       >
//         {[-1, 0, 1].map((offset) => {
//           const project = getProject(offset);

//           return (
//             <article
//               key={`${project.title}-${offset}`}
//               className={`project-card ${
//                 offset === 0
//                   ? "active"
//                   : offset === -1
//                     ? "left"
//                     : "right"
//               }`}
//             >
//               <div className="project-image">
//                 <img src={project.image} alt={project.title} />
//               </div>

//               <div className="project-content">
//                 <div className="project-meta">
//                   <span>{project.category}</span>
//                   <span>{project.year}</span>
//                 </div>

//                 <h3>{project.title}</h3>

//                 <p className="project-description">
//                   {project.description}
//                 </p>

//                 <div className="project-technologies">
//                   {project.technologies.map((technology) => (
//                     <span key={technology}>{technology}</span>
//                   ))}
//                 </div>

//                 <a
//                   href={project.link || undefined}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="project-link"
//                   onClick={(event) => {
//                     event.stopPropagation();

//                     if (!project.link) {
//                       event.preventDefault();
//                     }
//                   }}
//                   aria-disabled={!project.link}
//                 >
//                   OPEN PROJECT <span>↗</span>
//                 </a>
//               </div>
//             </article>
//           );
//         })}
//       </div>

//       {/* CAROUSEL CONTROLS */}
//       <div className="carousel-controls">
//         <button onClick={prev} aria-label="Previous project">
//           ←
//         </button>

//         <span>
//           {String(activeIndex + 1).padStart(2, "0")} /{" "}
//           {String(total).padStart(2, "0")}
//         </span>

//         <button onClick={next} aria-label="Next project">
//           →
//         </button>
//       </div>
//     </section>
//   );
// }



import { useRef, useState } from "react";
import type { PointerEvent, MouseEvent } from "react";
import "./ProjectsCarousel.css";

type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  technologies: string[];
  demo?: string;
  link: string;
  linkLabel: string;
};

const projects: Project[] = [
  {
    title: "GadgetKu ID",
    category: "E-Commerce Website",
    year: "2026",
    description:
      "Platform e-commerce gadget yang dilengkapi dengan pengelolaan produk, keranjang belanja, transaksi pelanggan, dan dashboard admin terintegrasi.",
    image: "/images/foto1.png",
    technologies: ["React.js", "JavaScript", "Flask", "MySQL"],
    demo: "",
    link: "https://github.com/fIbnuco/gadgetku-id",
    linkLabel: "GITHUB",
  },
  {
    title: "Weather Search",
    category: "Weather Application",
    year: "2026",
    description:
      "Aplikasi cuaca yang menyediakan informasi cuaca secara real-time berdasarkan lokasi yang dicari pengguna.",
    image: "/images/waste-detection.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "https://weather-search-liard.vercel.app",
    link: "https://github.com/fIbnuco/weather-search",
    linkLabel: "GITHUB",
  },
  {
    title: "Perbandingan YOLOv8n dan YOLOv9t",
    category: "AI & Object Detection",
    year: "2026",
    description:
      "Sistem deteksi sampah berbasis AI yang membandingkan model YOLOv8n dan YOLOv9t untuk mengidentifikasi serta mengklasifikasikan sampah organik dan anorganik.",
    image: "/images/YOLO.png",
    technologies: ["HTML", "FLASK"],
    demo: "",
    link: "https://github.com/fIbnuco/Perbandingan-YOLO8n-dan-YOLO9t-Pada-Sistem-Deteksi-Sampah-Orgnik-dan-Anorganik",
    linkLabel: "GITHUB",
  },
  {
    title: "FasionHub - Online Fashion Store",
    category: "E-Commerce Website",
    year: "2026",
    description:
      "Platform belanja fashion online yang menyediakan fitur penjelajahan produk, variasi produk, keranjang belanja, pengelolaan pesanan, dan pengalaman berbelanja yang mudah digunakan.",
    image: "/images/Fasion.png",
    technologies: ["HTML", "FLASK"],
    demo: "",
    link: "https://github.com/fIbnuco/FasionHub---Online-Fashion-Store",
    linkLabel: "GITHUB",
  },
   {
    title: "goexplore",
    category: "Travel Website",
    year: "2026",
    description:
      "Platform perjalanan yang dirancang untuk membantu pengguna menjelajahi destinasi, menemukan informasi wisata, dan merencanakan perjalanan dengan lebih mudah.",
    image: "/images/goexplore.png",
    technologies: ["React.js", "FLASK"],
    demo: "",
    link: "https://github.com/fIbnuco/GoExplore",
    linkLabel: "GITHUB",
  },
  {
    title: "Trip Tix",
    category: "Travel & Booking Application",
    year: "2026",
    description:
      "Aplikasi pemesanan perjalanan yang memungkinkan pengguna menjelajahi destinasi, memesan transportasi dan akomodasi hotel, serta menemukan berbagai penawaran perjalanan dalam satu platform.",
    image: "/images/Figma1.png",
    technologies: ["Figma"],
    demo: "",
    link: "https://www.figma.com/design/sK29ZWvIp27Yv230tsYt7j/Aplikasi-Trip-Tix?node-id=0-1&p=f&t=ACFb4HrOoEZZKxY3-0",
    linkLabel: "FIGMA",
  },
   {
    title: "ANALYSA.CAMP",
    category: "Camping Rental Website",
    year: "2026",
    description:
      "Website penyewaan perlengkapan camping yang dirancang untuk membantu pengguna menjelajahi paket camping yang tersedia dan menyewa perlengkapan outdoor dengan mudah untuk petualangan mereka.",
    image: "/images/Figma2.png",
    technologies: ["Figma"],
    demo: "",
    link: "https://www.figma.com/design/VMszSfzOGh9n71gi96qbOl/Website-Mac-Os--Copy-?node-id=0-1&p=f&t=CqLQvBi9sKsYxs8H-0",
    linkLabel: "FIGMA",
  },
];

export default function ProjectsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);
  const currentX = useRef(0);
  const pointerId = useRef<number | null>(null);
  const clickLock = useRef(false);
  const animationTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unlockTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = projects.length;

  const getProject = (offset: number) => {
    return projects[(activeIndex + offset + total) % total];
  };

  const navigate = (newDirection: number) => {
    if (clickLock.current) return;

    clickLock.current = true;

    setDirection(newDirection);
    setIsAnimating(true);

    setActiveIndex(
      (current) => (current + newDirection + total) % total
    );

    if (unlockTimeout.current) {
      clearTimeout(unlockTimeout.current);
    }

    unlockTimeout.current = setTimeout(() => {
      clickLock.current = false;
    }, 350);

    if (animationTimeout.current) {
      clearTimeout(animationTimeout.current);
    }

    animationTimeout.current = setTimeout(() => {
      setIsAnimating(false);
      setDirection(0);
    }, 1500);
  };

  const prev = () => navigate(-1);
  const next = () => navigate(1);

  // MULAI DRAG
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (clickLock.current) return;

    pointerId.current = event.pointerId;
    startX.current = event.clientX;
    currentX.current = event.clientX;

    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // PROSES DRAG
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerId.current !== event.pointerId) return;

    currentX.current = event.clientX;
  };

  // SELESAI DRAG
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== event.pointerId) return;

    const difference = currentX.current - startX.current;

    setIsDragging(false);
    pointerId.current = null;

    if (Math.abs(difference) > 55) {
      if (difference < 0) {
        next();
      } else {
        prev();
      }
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    pointerId.current = null;
  };

  // KLIK AREA KIRI DAN KANAN
  const handleStageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (Math.abs(currentX.current - startX.current) > 10) return;

    const stageRect = event.currentTarget.getBoundingClientRect();

    const activeCard = event.currentTarget.querySelector(
      ".project-card.active"
    );

    if (!activeCard) return;

    const activeRect = activeCard.getBoundingClientRect();

    const insideActiveCard =
      event.clientX >= activeRect.left &&
      event.clientX <= activeRect.right &&
      event.clientY >= activeRect.top &&
      event.clientY <= activeRect.bottom;

    if (insideActiveCard) return;

    if (event.clientX < stageRect.left + stageRect.width / 2) {
      prev();
    } else {
      next();
    }
  };

  return (
    <section className="projects-carousel">
      <div
        className={`carousel-stage ${
          isAnimating
            ? direction === 1
              ? "moving-next"
              : "moving-prev"
            : ""
        } ${isDragging ? "dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={handleStageClick}
      >
        {[-1, 0, 1].map((offset) => {
          const project = getProject(offset);

          return (
            <article
              key={`${project.title}-${offset}`}
              className={`project-card ${
                offset === 0
                  ? "active"
                  : offset === -1
                    ? "left"
                    : "right"
              }`}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {/* PROJECT BUTTONS */}
                <div className="project-actions">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => event.stopPropagation()}
                    >
                      LIVE DEMO <span>↗</span>
                    </a>
                  )}

                 {project.link && (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
    onPointerDown={(event) => event.stopPropagation()}
    onClick={(event) => event.stopPropagation()}
  >
    {project.linkLabel} <span>↗</span>
  </a>
)}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button onClick={prev} aria-label="Previous project">
          ←
        </button>

        <span>
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>

        <button onClick={next} aria-label="Next project">
          →
        </button>
      </div>
    </section>
  );
}
