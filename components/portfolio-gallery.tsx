'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface ProjectImage {
  id: string
  image: string
  location: string
  services: string[]
  description: string
  width?: number
  height?: number
}

interface PortfolioGalleryProps {
  projects: ProjectImage[]
}

const DEFAULT_IMAGES: ProjectImage[] = [
  {
    id: '1',
    image: '/images/1.jpg',
    location: 'Suburban Home Exterior',
    services: ['Exterior Upgrade', 'Landscaping'],
    description:
      'Complete exterior renovation with new landscaping and patio design featuring natural stone walkways and lush garden beds.',
    width: 400,
    height: 400,
  },
  {
    id: '2',
    image: '/images/2.jpg',
    location: 'Brick Home Entryway',
    services: ['Interior Remodel', 'Landscaping'],
    description:
      'Elegant entry renovation with carefully designed landscape featuring ornamental shrubs and decorative gravel beds.',
    width: 400,
    height: 450,
  },
  {
    id: '3',
    image: '/images/3.jpg',
    location: 'Modern Home Siding',
    services: ['Exterior Upgrade', 'Siding'],
    description:
      'Contemporary home featuring beautiful siding with complementary landscaping and refined curb appeal throughout.',
    width: 400,
    height: 550,
  },
  {
    id: '4',
    image: '/images/4.jpg',
    location: 'Residential Addition',
    services: ['Interior Remodel', 'Addition'],
    description:
      'Successful home addition featuring seamless interior integration with modern updates and enhanced living space.',
    width: 400,
    height: 480,
  },
]

export function PortfolioGallery({ projects = DEFAULT_IMAGES }: PortfolioGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [filter, setFilter] = useState<string>('All')

  const allServices = [
    'All',
    ...Array.from(new Set(projects.flatMap((p) => p.services))),
  ]

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.services.includes(filter))

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredProjects.length
    )
  }

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredProjects.length) % filteredProjects.length
    )
  }

  return (
    <div className="w-full bg-gradient-to-b from-slate-900 to-slate-950 py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Our Portfolio
          </h2>
          <p className="text-lg text-slate-300">
            Discover our completed projects and expertise
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {allServices.map((service) => (
            <motion.button
              key={service}
              onClick={() => setFilter(service)}
              className={`rounded-full px-6 py-2 font-medium transition-all ${
                filter === service
                  ? 'bg-amber-500 text-slate-900'
                  : 'border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {service}
            </motion.button>
          ))}
        </div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative h-80 cursor-pointer overflow-hidden rounded-lg shadow-lg sm:h-96"
                onClick={() => {
                  const currentIndex = filteredProjects.findIndex(
                    (p) => p.id === project.id
                  )
                  setSelectedIndex(currentIndex)
                }}
              >
                {/* Image */}
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.location}
                  fill
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/60"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content Overlay */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-between p-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Service Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="inline-block rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-amber-500"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  {/* Location & Button */}
                  <div>
                    <h3 className="mb-3 text-xl font-bold text-white">
                      {project.location}
                    </h3>
                    <motion.button
                      className="inline-block rounded border border-amber-500 px-4 py-2 text-sm font-semibold text-amber-500 transition-all hover:bg-amber-500 hover:text-slate-900"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                className="relative w-full max-w-4xl"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <motion.button
                  className="absolute -right-12 -top-12 text-amber-500 transition-colors hover:text-amber-400 sm:-right-10 sm:-top-10"
                  onClick={() => setSelectedIndex(null)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={40} />
                </motion.button>

                {/* Main Image */}
                <div className="relative aspect-auto overflow-hidden rounded-lg">
                  <Image
                    src={filteredProjects[selectedIndex].image || "/placeholder.svg"}
                    alt={filteredProjects[selectedIndex].location}
                    width={1200}
                    height={800}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>

                {/* Navigation Arrows */}
                <motion.button
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 text-amber-500 transition-colors hover:text-amber-400 sm:-translate-x-20"
                  onClick={handlePrev}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft size={48} />
                </motion.button>

                <motion.button
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 text-amber-500 transition-colors hover:text-amber-400 sm:translate-x-20"
                  onClick={handleNext}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight size={48} />
                </motion.button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 rounded-full bg-slate-900/80 px-4 py-2 text-sm font-medium text-amber-500">
                  {selectedIndex + 1} / {filteredProjects.length}
                </div>

                {/* Project Details */}
                <motion.div
                  className="mt-6 rounded-lg bg-slate-800/50 p-6 backdrop-blur"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="mb-2 text-2xl font-bold text-white">
                    {filteredProjects[selectedIndex].location}
                  </h3>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {filteredProjects[selectedIndex].services.map((service) => (
                      <span
                        key={service}
                        className="inline-block rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-amber-500"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-300">
                    {filteredProjects[selectedIndex].description}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
