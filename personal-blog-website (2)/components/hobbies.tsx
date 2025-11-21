import Image from "next/image"

export default function Hobbies() {
  const hobbies = [
    {
      id: 1,
      title: "Electrónica e IoT",
      description:
        "Nos encanta trabajar con prototipos, microcontroladores como el ESP32, sensores y sistemas de automatización. Juntos disfrutamos crear dispositivos útiles e innovadores que conectan el mundo físico con el digital.",
      image: "/electronica-iot.png",
    },
    {
      id: 2,
      title: "Cocina",
      description:
        "La cocina es nuestro espacio de desconexión y creatividad. Nos encanta experimentar con sabores, aprender técnicas nuevas y compartir platos que reflejen nuestra complicidad y amor por la buena comida.",
      image: "/cocina.png",
    },
    {
      id: 3,
      title: "Diseño 3D",
      description:
        "El modelado 3D nos permite transformar ideas abstractas en objetos reales. Es un hobby que une creatividad, ingeniería y precisión, y nos ayuda a materializar proyectos de forma visual y funcional en equipo.",
      image: "/diseno-3d.png",
    },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Nuestros Hobbies</h2>
          <div className="h-1 w-16 bg-primary rounded"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {hobbies.map((hobby) => (
            <div
              key={hobby.id}
              className="bg-background rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="w-full h-48 bg-muted overflow-hidden relative">
                <Image src={hobby.image || "/placeholder.svg"} alt={hobby.title} fill className="object-cover" />
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold mb-3 text-balance">{hobby.title}</h3>
                <p className="text-foreground/80 leading-relaxed text-sm sm:text-base">{hobby.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
