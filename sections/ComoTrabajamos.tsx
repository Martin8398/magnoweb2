"use client";

import { motion } from "framer-motion";

export default function ComoTrabajamos() {
  return (
    <section className="py-24 bg-white" data-navbar-theme="light">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* TÍTULO */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-light mb-16"
        >
          ¿Cómo trabajamos?
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12">
          
          {[
            {
              title: "Diagnóstico preciso",
              text: "Analizamos cada obra en detalle para identificar el problema real y aplicar la solución correcta desde el inicio.",
            },
            {
              title: "Monitoreo con drones",
              text: "Utilizamos drones para inspeccionar y seguir el avance de los trabajos, logrando mayor control y precisión en cada etapa.",
            },
            {
              title: "Trabajo seguro en altura",
              text: "Nuestro equipo está capacitado para realizar intervenciones en altura de forma segura, eficiente y profesional.",
            },
            {
              title: "Resultados duraderos",
              text: "No buscamos soluciones temporales, sino trabajos que protejan y revaloricen el edificio a largo plazo.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <h3 className="text-xl mb-2 text-[var(--primary)]">
                {item.title}
              </h3>
              <p className="text-gray-500">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}