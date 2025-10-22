import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Menu } from "@/components/menu"
import { Reservation } from "@/components/reservation"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Testimonials } from "@/components/testimonials"
import { Chefs } from "@/components/chefs"
import { FeaturedItems } from "@/components/featured-items"
import { QuickActions } from "@/components/quick-actions"
import { CategoryShowcase } from "@/components/category-showcase"
import { RecentOrders } from "@/components/recent-orders"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <QuickActions />
        <FeaturedItems />
        <CategoryShowcase />
        <RecentOrders />
        <About />
        <Menu />
        <Chefs />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
