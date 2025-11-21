export default function Biography() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Sobre Nosotros</h2>
          <div className="h-1 w-16 bg-primary rounded"></div>
        </div>

        <div className="space-y-4">
          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed">
            Hola, somos <span className="font-semibold">Dharien y Angie</span>. Esta página es un espacio donde
            compartimos nuestras pasiones, proyectos y creatividad en conjunto. Dharien es un apasionado por la
            mecatrónica, la inteligencia artificial y el diseño tecnológico, mientras que Angie aporta su visión
            creativa y colaborativa en cada proyecto que emprendemos.
          </p>
          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed">
            Juntos, nos encanta aprender, experimentar y crear soluciones innovadoras que integren hardware, software e
            ideas creativas. Nos une la curiosidad por la tecnología, la cocina, el diseño y la capacidad de ver
            posibilidades en donde otros ven limitaciones. En esta página reunimos nuestros gustos compartidos,
            proyectos colaborativos y creaciones potenciadas por herramientas de inteligencia artificial.
          </p>
        </div>

        <div className="pt-4">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
            Innovación en Equipo
          </div>
        </div>
      </div>
    </section>
  )
}
