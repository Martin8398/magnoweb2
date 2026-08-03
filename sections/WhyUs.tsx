import Counter from "../components/ui/Counter";

export default function WhyUs() {
  return (
    <section className="py-24 bg-light" data-navbar-theme="light">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-light mb-16">
          Por qué elegirnos
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-light flex items-center justify-center gap-4">
              <span className="text-[var(--primary)]">
                <Counter to={700} />
              </span>
              <span>Obras realizadas</span>
            </h2>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-light flex items-center justify-center gap-4">
              <span className="text-[var(--primary)]">
                <Counter to={30} />
              </span>
              <span>Años de experiencia</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
