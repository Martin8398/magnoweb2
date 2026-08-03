"use client";

import GalleryLightbox from "@/components/GalleryLigthbox";
import type { Proyecto } from "@/data/proyectos";
import { servicios } from "@/data/servicios";
import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

interface Props {
  proyectos: Proyecto[];
  servicioSlug?: string;
}

interface ImagenProyectoProps {
  slug: string;
  alt: string;
  className?: string;
  onResolved?: (src: string) => void;
}

const IMAGEN_FALLBACK = "/images/placeholder.jpg";
const PROYECTOS_POR_CARGA = 10;

const filtrosIngenieria = [
  {
    slug: "todos",
    nombre: "Todos",
  },
  {
    slug: "frentes",
    nombre: "Frentes",
  },
  {
    slug: "contrafrentes",
    nombre: "Contrafrentes",
  },
  {
    slug: "medianeras",
    nombre: "Medianeras",
  },
  {
    slug: "pozos-aire-y-luz",
    nombre: "Pozos de aire y luz",
  },
] as const;

const filtrosServicios = [
  {
    slug: "todos",
    nombre: "Todos",
  },
  ...servicios.map((servicio) => ({
    slug: servicio.slug,
    nombre: servicio.nombre,
  })),
];

type CategoriaFiltro =
  (typeof filtrosIngenieria)[number]["slug"];

function obtenerCandidatosImagen(slug: string) {
  if (!slug) {
    return [IMAGEN_FALLBACK];
  }

  return [
    `/images/proyectos/${slug}/placeholder.jpg`,
    `/images/proyectos/${slug}/placeholder.png`,
    IMAGEN_FALLBACK,
  ];
}

function ImagenProyecto({
  slug,
  alt,
  className,
  onResolved,
}: ImagenProyectoProps) {
  const candidatos = useMemo(
    () => obtenerCandidatosImagen(slug),
    [slug],
  );

  const [indiceImagen, setIndiceImagen] = useState(0);

  useEffect(() => {
    setIndiceImagen(0);
  }, [slug]);

  const imagenActual =
    candidatos[indiceImagen] ?? IMAGEN_FALLBACK;

  function manejarErrorImagen() {
    setIndiceImagen((indiceActual) => {
      const siguienteIndice = indiceActual + 1;

      if (siguienteIndice >= candidatos.length) {
        return indiceActual;
      }

      return siguienteIndice;
    });
  }

  return (
    <Image
      key={imagenActual}
      src={imagenActual}
      alt={alt}
      fill
      sizes="
        (max-width: 768px) 100vw,
        (max-width: 1280px) 50vw,
        33vw
      "
      onLoad={() => onResolved?.(imagenActual)}
      onError={manejarErrorImagen}
      className={className}
    />
  );
}

export default function GaleriaProyectos({
  proyectos,
  servicioSlug,
}: Props) {
  const [servicioActivo, setServicioActivo] =
    useState<string>("todos");

  const [categoriaActiva, setCategoriaActiva] =
    useState<CategoriaFiltro>("todos");

  const [cantidadVisible, setCantidadVisible] = useState(
    PROYECTOS_POR_CARGA,
  );

  const [indiceProyectoActivo, setIndiceProyectoActivo] =
    useState<number | null>(null);

  const [imagenLightbox, setImagenLightbox] =
    useState<string | null>(null);

  const imagenesResueltasRef = useRef(
    new Map<string, string>(),
  );

  const solicitudImagenRef = useRef(0);

  const esVistaGeneral = servicioSlug === undefined;

  const servicioSeleccionado = esVistaGeneral
    ? servicioActivo === "todos"
      ? null
      : servicioActivo
    : servicioSlug;

  const esIngenieriaEdilicia =
    servicioSeleccionado === "ingenieria-edilicia";

  const proyectosFiltrados = useMemo(() => {
    let resultado = [...proyectos];

    if (servicioSeleccionado) {
      resultado = resultado.filter((proyecto) =>
        proyecto.servicios.some(
          (relacion) =>
            relacion.servicio === servicioSeleccionado,
        ),
      );
    }

    if (
      esIngenieriaEdilicia &&
      categoriaActiva !== "todos"
    ) {
      resultado = resultado.filter((proyecto) =>
        proyecto.servicios.some(
          (relacion) =>
            relacion.servicio ===
              "ingenieria-edilicia" &&
            relacion.categoria === categoriaActiva,
        ),
      );
    }

    return resultado.sort((a, b) =>
      a.nombre.localeCompare(b.nombre, "es", {
        sensitivity: "base",
      }),
    );
  }, [
    proyectos,
    servicioSeleccionado,
    esIngenieriaEdilicia,
    categoriaActiva,
  ]);

  const proyectosVisibles = proyectosFiltrados.slice(
    0,
    cantidadVisible,
  );

  const hayMasProyectos =
    cantidadVisible < proyectosFiltrados.length;

  const proyectoActivo =
    indiceProyectoActivo !== null
      ? proyectosVisibles[indiceProyectoActivo]
      : null;

  useEffect(() => {
    solicitudImagenRef.current += 1;
    setCategoriaActiva("todos");
    setCantidadVisible(PROYECTOS_POR_CARGA);
    setIndiceProyectoActivo(null);
    setImagenLightbox(null);
  }, [servicioActivo, servicioSlug]);

  useEffect(() => {
    solicitudImagenRef.current += 1;
    setCantidadVisible(PROYECTOS_POR_CARGA);
    setIndiceProyectoActivo(null);
    setImagenLightbox(null);
  }, [categoriaActiva]);

  function comprobarImagen(
    src: string,
  ): Promise<boolean> {
    return new Promise((resolve) => {
      const imagen = new window.Image();

      imagen.onload = () => resolve(true);
      imagen.onerror = () => resolve(false);
      imagen.src = src;
    });
  }

  async function resolverImagenProyecto(
    slug: string,
  ): Promise<string> {
    if (!slug) {
      return IMAGEN_FALLBACK;
    }

    const imagenGuardada =
      imagenesResueltasRef.current.get(slug);

    if (imagenGuardada) {
      return imagenGuardada;
    }

    const candidatos = obtenerCandidatosImagen(slug);

    for (const candidato of candidatos) {
      if (candidato === IMAGEN_FALLBACK) {
        imagenesResueltasRef.current.set(
          slug,
          IMAGEN_FALLBACK,
        );

        return IMAGEN_FALLBACK;
      }

      const existe = await comprobarImagen(candidato);

      if (existe) {
        imagenesResueltasRef.current.set(
          slug,
          candidato,
        );

        return candidato;
      }
    }

    return IMAGEN_FALLBACK;
  }

  async function abrirProyecto(index: number) {
    const proyecto = proyectosVisibles[index];

    if (!proyecto) return;

    const solicitudActual =
      ++solicitudImagenRef.current;

    const imagenResuelta =
      await resolverImagenProyecto(proyecto.slug);

    if (
      solicitudActual !== solicitudImagenRef.current
    ) {
      return;
    }

    setImagenLightbox(imagenResuelta);
    setIndiceProyectoActivo(index);
  }

  function cerrarLightbox() {
    solicitudImagenRef.current += 1;
    setIndiceProyectoActivo(null);
    setImagenLightbox(null);
  }

  function verMasProyectos() {
    setCantidadVisible((cantidadActual) =>
      Math.min(
        cantidadActual + PROYECTOS_POR_CARGA,
        proyectosFiltrados.length,
      ),
    );
  }

  function siguienteProyecto() {
    if (
      indiceProyectoActivo === null ||
      proyectosVisibles.length <= 1
    ) {
      return;
    }

    const nuevoIndice =
      indiceProyectoActivo ===
      proyectosVisibles.length - 1
        ? 0
        : indiceProyectoActivo + 1;

    void abrirProyecto(nuevoIndice);
  }

  function anteriorProyecto() {
    if (
      indiceProyectoActivo === null ||
      proyectosVisibles.length <= 1
    ) {
      return;
    }

    const nuevoIndice =
      indiceProyectoActivo === 0
        ? proyectosVisibles.length - 1
        : indiceProyectoActivo - 1;

    void abrirProyecto(nuevoIndice);
  }

  return (
    <>
      {esVistaGeneral && (
        <div className="mb-10">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Filtrar por servicio
          </p>

          <div className="flex flex-wrap gap-3">
            {filtrosServicios.map((filtro) => {
              const estaActivo =
                servicioActivo === filtro.slug;

              return (
                <button
                  type="button"
                  key={filtro.slug}
                  onClick={() =>
                    setServicioActivo(filtro.slug)
                  }
                  aria-pressed={estaActivo}
                  className={`
                    border
                    px-6
                    py-3
                    text-xs
                    uppercase
                    tracking-[0.2em]
                    cursor-pointer
                    transition-all
                    duration-300

                    ${
                      estaActivo
                        ? "border-black bg-black text-white"
                        : `
                          border-black/30
                          bg-transparent
                          text-black
                          hover:border-black
                          hover:bg-black
                          hover:text-white
                        `
                    }
                  `}
                >
                  {filtro.nombre}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {esIngenieriaEdilicia && (
        <div className="mb-12">
          {esVistaGeneral && (
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-neutral-500">
              Tipo de obra
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {filtrosIngenieria.map((filtro) => {
              const estaActivo =
                categoriaActiva === filtro.slug;

              return (
                <button
                  type="button"
                  key={filtro.slug}
                  onClick={() =>
                    setCategoriaActiva(filtro.slug)
                  }
                  aria-pressed={estaActivo}
                  className={`
                    border
                    px-6
                    py-3
                    text-xs
                    uppercase
                    tracking-[0.2em]
                    cursor-pointer
                    transition-all
                    duration-300

                    ${
                      estaActivo
                        ? `
                          border-[#eb5047]
                          bg-[#eb5047]
                          text-white
                        `
                        : `
                          border-black/20
                          bg-transparent
                          text-black
                          hover:border-[#eb5047]
                          hover:text-[#eb5047]
                        `
                    }
                  `}
                >
                  {filtro.nombre}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="mb-8 text-sm text-neutral-500">
        {proyectosFiltrados.length === 1
          ? "1 obra encontrada"
          : `${proyectosFiltrados.length} obras encontradas`}
      </p>

      {proyectosVisibles.length > 0 ? (
        <>
          <div className="flex flex-wrap justify-center gap-6">
            {proyectosVisibles.map(
              (proyecto, index) => (
                <button
                  type="button"
                  key={proyecto.id}
                  onClick={() =>
                    void abrirProyecto(index)
                  }
                  aria-label={`Ampliar proyecto ${
                    proyecto.nombre ||
                    proyecto.direccion
                  }`}
                  className="
                    block
                    w-full
                    text-left
                    md:w-[calc(50%_-_12px)]
                    xl:w-[calc(33.333%_-_16px)]
                  "
                >
                  <article
                    className="
                      relative
                      aspect-[3/4]
                      overflow-hidden
                      cursor-pointer
                      group
                      rounded-[4px]
                      shadow-[0_30px_60px_rgba(0,0,0,0.18)]
                      hover:shadow-[0_40px_80px_rgba(0,0,0,0.28)]
                      transition-all
                      duration-700
                    "
                  >
                    <ImagenProyecto
                      slug={proyecto.slug}
                      alt={
                        proyecto.nombre ||
                        proyecto.direccion
                      }
                      onResolved={(src) => {
                        if (proyecto.slug) {
                          imagenesResueltasRef.current.set(
                            proyecto.slug,
                            src,
                          );
                        }
                      }}
                      className="
                        object-cover
                        transition-transform
                        duration-[1200ms]
                        ease-out
                        group-hover:scale-110
                      "
                    />

                    <div
                      className="
                        absolute
                        inset-0
                        bg-black/40
                        transition-all
                        duration-700
                        group-hover:bg-black/25
                      "
                    />

                    <div
                      className="
                        absolute
                        inset-0
                        flex
                        flex-col
                        items-center
                        justify-center
                        px-8
                        text-center
                      "
                    >
                      <h2
                        className="
                          text-3xl
                          md:text-4xl
                          font-light
                          tracking-wide
                          text-white
                        "
                      >
                        {proyecto.direccion}
                      </h2>

                      <span
                        className="
                          mt-5
                          translate-y-2
                          border
                          border-white/50
                          px-5
                          py-2
                          text-[10px]
                          uppercase
                          tracking-[0.2em]
                          text-white
                          opacity-0
                          transition-all
                          duration-500
                          group-hover:translate-y-0
                          group-hover:opacity-100
                        "
                      >
                        Ampliar
                      </span>
                    </div>
                  </article>
                </button>
              ),
            )}
          </div>

          {hayMasProyectos && (
            <div className="mt-14 flex justify-center">
              <button
                type="button"
                onClick={verMasProyectos}
                className="
                  border
                  border-black
                  px-10
                  py-4
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-black
                  cursor-pointer
                  transition-all
                  duration-300
                  hover:bg-black
                  hover:text-white
                "
              >
                Ver más
              </button>
            </div>
          )}

          {proyectosFiltrados.length >
            PROYECTOS_POR_CARGA && (
            <p className="mt-6 text-center text-sm text-neutral-500">
              Mostrando {proyectosVisibles.length} de{" "}
              {proyectosFiltrados.length} obras
            </p>
          )}
        </>
      ) : (
        <div className="border border-black/10 py-20 text-center">
          <p className="text-lg text-neutral-500">
            No hay obras cargadas para este filtro.
          </p>
        </div>
      )}

      {proyectoActivo && imagenLightbox && (
        <GalleryLightbox
          open={indiceProyectoActivo !== null}
          image={imagenLightbox}
          title={
            proyectoActivo.direccion ||
            proyectoActivo.nombre
          }
          onClose={cerrarLightbox}
          onNext={siguienteProyecto}
          onPrev={anteriorProyecto}
        />
      )}
    </>
  );
}