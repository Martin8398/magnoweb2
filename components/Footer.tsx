"use client";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* LOGO */}
          <div className="text-center md:text-left">
            <p className="text-xl tracking-wide font-medium">MAGNO</p>
            <p className="text-xs tracking-[0.3em] text-gray-400 uppercase">
              Constructora
            </p>
          </div>

          {/* REDES */}
          <div className="flex gap-8 text-sm text-gray-400">
            <a
              href="https://api.whatsapp.com/send?phone=5491135785982&text=Hola%20Pablo%20como%20estas%2C%20me%20gustaria%20acceder%20a%20una%20cotizacion%20gratuita"
              target="_blank"
              className="hover:text-white transition duration-300"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/constructoramagnopinturas/"
              target="_blank"
              className="hover:text-white transition duration-300"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/constructoramagno.pinturas.1"
              target="_blank"
              className="hover:text-white transition duration-300"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* DIVISOR */}
        <div className="w-full h-px bg-white/10" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">

          <p>
            © {new Date().getFullYear()} Magno Constructora. Todos los derechos
            reservados.
          </p>

          <p>
            Desarrollo web por{" "}
            <span className="text-gray-300 hover:text-primary transition duration-300 font-medium">
              Martín Larrosa
            </span>
          </p>
        </div>

      </div>
    </footer>
  );
}