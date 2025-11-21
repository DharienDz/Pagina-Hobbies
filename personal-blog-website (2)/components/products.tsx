export default function Products() {
  const products = [
    {
      id: 1,
      title: "SmartDesk Mini",
      description:
        "Gadget personal para estudiantes de ingeniería, con pantalla integrada, notificaciones inteligentes y conectividad IoT.",
      image: "/smartdesk-mini.png",
    },
    {
      id: 2,
      title: "AI Focus Band",
      description:
        "Pulsera inteligente que analiza niveles de concentración, cansancio y productividad usando algoritmos de IA.",
      image: "/ai-focus-band.png",
    },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Bitácora Creativa de Dharien y Angie</h2>
          <div className="h-1 w-16 bg-primary rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Image Placeholder */}
              <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold mb-4 text-balance">{product.title}</h3>
                <p className="text-foreground/85 leading-relaxed mb-6 text-base sm:text-lg">{product.description}</p>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors">
                  Ver más
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
