"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const enlaces = [
  {
    nombre: "Inicio",
    href: "/#inicio",
  },
  {
    nombre: "Servicios",
    href: "/#servicios",
  },
  {
    nombre: "Proyectos",
    href: "/proyectos",
  },
  {
    nombre: "Contacto",
    href: "/#contacto",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [darkSection, setDarkSection] = useState(true);

  // BLOQUEAR SCROLL
  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = open ? "hidden" : overflowAnterior;

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [open]);

  // DETECTAR SECCIÓN
  useEffect(() => {
    const handleNavbarTheme = () => {
      const navbarHeight = 80;

      const element = document.elementFromPoint(
        window.innerWidth / 2,
        navbarHeight,
      );

      if (!element) return;

      const section = element.closest("[data-navbar-theme]");

      if (!section) return;

      const theme = section.getAttribute("data-navbar-theme");

      setDarkSection(theme === "dark");
    };

    handleNavbarTheme();

    window.addEventListener("scroll", handleNavbarTheme, {
      passive: true,
    });
    window.addEventListener("resize", handleNavbarTheme);

    return () => {
      window.removeEventListener("scroll", handleNavbarTheme);
      window.removeEventListener("resize", handleNavbarTheme);
    };
  }, []);

  function cerrarMenu() {
    setOpen(false);
  }

  return (
    <>
      <header
        className={`
          fixed
          top-0
          left-0
          z-[9999]
          w-full
          transition-all
          duration-500

          ${
            open
              ? "bg-white"
              : `
                bg-white/20
                backdrop-blur-xl
                border-b
                border-white/10
                shadow-[0_2px_20px_rgba(0,0,0,0.04)]
              `
          }
        `}
      >
        <div
          className={`
            max-w-6xl
            mx-auto
            flex
            items-center
            justify-between
            px-6
            py-4
            transition-colors
            duration-500

            ${
              darkSection && !open
                ? "text-white"
                : "text-black"
            }
          `}
        >
          {/* LOGO */}
          <a
            href="/#inicio"
            onClick={cerrarMenu}
            className="
              text-lg
              font-montserrat
              font-semibold
              tracking-wide
            "
          >
            MAGNO
          </a>

          {/* DESKTOP */}
          <nav
            className="
              hidden
              md:flex
              items-center
              gap-10
              text-sm
              font-montserrat
              font-medium
              tracking-wide
            "
          >
            {enlaces.map((enlace) => (
              <a
                key={enlace.nombre}
                href={enlace.href}
                className="
                  relative
                  text-inherit
                  uppercase
                  tracking-[0.18em]
                  text-[13px]
                  transition-all
                  duration-500
                  ease-out
                  hover:text-[#eb5047]

                  after:absolute
                  after:left-0
                  after:-bottom-1
                  after:h-[1px]
                  after:w-0
                  after:bg-[#eb5047]
                  after:transition-all
                  after:duration-500
                  after:ease-out

                  hover:after:w-full
                "
              >
                {enlace.nombre}
              </a>
            ))}
          </nav>

          {/* BURGER */}
          <button
            type="button"
            onClick={() => setOpen((estadoActual) => !estadoActual)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="
              md:hidden
              flex
              flex-col
              gap-1
              z-[10000]
              cursor-pointer
            "
          >
            <span
              className={`
                block
                w-6
                h-[2px]
                transition-all
                duration-500

                ${
                  darkSection && !open
                    ? "bg-white"
                    : "bg-black"
                }

                ${
                  open
                    ? "rotate-45 translate-y-[6px]"
                    : ""
                }
              `}
            />

            <span
              className={`
                block
                w-6
                h-[2px]
                transition-all
                duration-500

                ${
                  darkSection && !open
                    ? "bg-white"
                    : "bg-black"
                }

                ${open ? "opacity-0" : ""}
              `}
            />

            <span
              className={`
                block
                w-6
                h-[2px]
                transition-all
                duration-500

                ${
                  darkSection && !open
                    ? "bg-white"
                    : "bg-black"
                }

                ${
                  open
                    ? "-rotate-45 -translate-y-[6px]"
                    : ""
                }
              `}
            />
          </button>
        </div>
      </header>

      {/* MENÚ MOBILE */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              scaleY: 0,
            }}
            animate={{
              scaleY: 1,
            }}
            exit={{
              scaleY: 0,
            }}
            transition={{
              duration: 0.45,
              ease: [0.83, 0, 0.17, 1],
            }}
            style={{
              transformOrigin: "top",
            }}
            className="
              fixed
              inset-0
              z-[9998]
              bg-black/70
              backdrop-blur-xl
              flex
              items-center
              justify-center
            "
          >
            <motion.nav
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.2,
                  },
                },
              }}
              className="
                flex
                flex-col
                items-center
                gap-8
                text-white
                text-2xl
                font-montserrat
                tracking-wide
              "
            >
              {enlaces.map((enlace) => (
                <motion.a
                  key={enlace.nombre}
                  href={enlace.href}
                  onClick={cerrarMenu}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: -20,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  className="
                    uppercase
                    transition-colors
                    duration-300
                    hover:text-[#eb5047]
                  "
                >
                  {enlace.nombre}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}