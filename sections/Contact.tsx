"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.message) {
      alert("Por favor completá todos los campos");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setForm({ name: "", phone: "", email: "", message: "" });
      }
    } catch (err) {
      alert("Error al enviar. Intentá nuevamente.");
    }

    setLoading(false);
  };

  return (
    <section
      className="relative py-32 bg-black text-white overflow-hidden"
      id="contacto" data-navbar-theme="dark"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-10 
        [background-image:linear-gradient(#ffffff22_1px,transparent_1px),linear-gradient(90deg,#ffffff22_1px,transparent_1px)]
        [background-size:40px_40px]"
      />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* TEXTO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary tracking-widest text-sm mb-4">CONTACTO</p>

          <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6">
            Dejá de perder tiempo con{" "}
            <span className="text-primary">soluciones que no funcionan</span>
          </h2>

          <p className="text-gray-400 mb-6">
            Detectamos el problema real y te damos una solución definitiva, sin
            vueltas ni parches temporales.
          </p>

          <p className="text-lg mb-8">
            <span className="text-primary font-medium">
              Cotización 100% gratuita
            </span>{" "}
            y sin compromiso.
          </p>

          <p className="text-gray-500 text-sm">
            Respuesta rápida. Atención personalizada.
          </p>

          {/* WhatsApp */}
          <a
            href="https://api.whatsapp.com/send?phone=5491135785982&text=Hola%20Pablo%20como%20estas%2C%20me%20gustaria%20acceder%20a%20una%20cotizacion%20gratuita"
            target="_blank"
            className="mt-6 inline-block px-6 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300"
          >
            Escribinos por WhatsApp
          </a>
        </motion.div>

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-md p-8  border border-white/10"
        >
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Nombre"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-transparent border border-white/20 px-4 py-3 outline-none"
            />

            <input
              type="tel"
              placeholder="Teléfono"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="bg-transparent border border-white/20 px-4 py-3 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-transparent border border-white/20 px-4 py-3 outline-none focus:border-primary transition"
            />

            <textarea
              placeholder="Contanos tu problema"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="bg-transparent border border-white/20 px-4 py-3 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-4 px-6 py-4 bg-primary text-white 
              transition-all duration-300 hover:bg-white hover:text-black
              disabled:opacity-50"
            >
              {loading ? "Enviando..." : "SOLICITAR PRESUPUESTO"}
            </button>

            {/* MENSAJE DE ÉXITO */}
            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-6">
                  ✓
                </div>

                <h3 className="text-xl mb-2">Mensaje enviado</h3>

                <p className="text-gray-400 text-sm">
                  Te vamos a responder a la brevedad.
                </p>
              </motion.div>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
