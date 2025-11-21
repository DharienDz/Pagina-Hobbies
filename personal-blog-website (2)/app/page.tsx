"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Biography from "@/components/biography"
import Hobbies from "@/components/hobbies"
import Products from "@/components/products"
import Footer from "@/components/footer"

export default function Home() {
  const [activeSection, setActiveSection] = useState("inicio")

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <Biography />
        <Hobbies />
        <Products />
      </main>
      <Footer />
    </div>
  )
}
