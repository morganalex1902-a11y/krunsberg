import Image from 'next/image'
import { PortfolioGallery } from '@/components/portfolio-gallery'

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.jpg"
              alt="Krunsberg Property Services"
              width={60}
              height={60}
              className="h-16 w-auto"
            />
            <div>
              <h1 className="text-2xl font-bold text-amber-500">Krunsberg</h1>
              <p className="text-sm text-slate-400">Property Services</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#portfolio" className="text-slate-300 hover:text-amber-500 transition-colors font-medium">
              Portfolio
            </a>
            <a href="#services" className="text-slate-300 hover:text-amber-500 transition-colors font-medium">
              Services
            </a>
            <a href="#contact" className="text-slate-300 hover:text-amber-500 transition-colors font-medium">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Premium Property Services
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300">
            Transform your home with our expert team. From exterior upgrades to complete renovations, we deliver excellence in every project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="rounded-lg bg-amber-500 px-8 py-3 font-semibold text-slate-900 transition-all hover:bg-amber-400">
              Get Started
            </button>
            <button className="rounded-lg border border-amber-500 px-8 py-3 font-semibold text-amber-500 transition-all hover:bg-amber-500 hover:text-slate-900">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio">
        <PortfolioGallery />
      </section>

      {/* Services Section */}
      <section id="services" className="border-t border-slate-800 bg-slate-950 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Our Services
            </h2>
            <p className="text-lg text-slate-300">
              Comprehensive solutions for all your property needs
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Exterior Upgrades', description: 'Siding, roofing, and weatherproofing' },
              { title: 'Interior Remodels', description: 'Kitchens, bathrooms, and living spaces' },
              { title: 'Landscaping', description: 'Design and installation of outdoor spaces' },
              { title: 'Home Additions', description: 'Expand your space with quality construction' },
            ].map((service, index) => (
              <div
                key={index}
                className="rounded-lg border border-slate-800 bg-slate-800/50 p-6 backdrop-blur hover:border-amber-500 transition-colors"
              >
                <h3 className="mb-2 text-xl font-bold text-amber-500">
                  {service.title}
                </h3>
                <p className="text-slate-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-3 mb-8">
            <div>
              <h3 className="mb-4 font-bold text-white">Krunsberg</h3>
              <p className="text-slate-400 text-sm">
                Premium property services dedicated to quality and excellence.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-bold text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-amber-500 transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-500 transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-500 transition-colors">
                    About
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-bold text-white">Contact</h4>
              <p className="text-sm text-slate-400">
                Ready to transform your property?
              </p>
              <a
                href="mailto:info@krunsberg.com"
                className="mt-2 inline-block text-amber-500 hover:text-amber-400 transition-colors text-sm font-medium"
              >
                Get in Touch
              </a>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>
              &copy; 2024 Krunsberg Property Services. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
