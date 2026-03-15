'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState } from 'react'
import { X } from 'lucide-react'

export default function GallerySection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    { src: '/images/image.png', alt: 'Unhas artísticas vermelhas elegantes' },
    { src: '/images/image (2).png', alt: 'Unhas azuis e roxas sofisticadas' },
    { src: '/images/image (3).png', alt: 'Unhas prateadas modernas' },
    { src: '/images/image (4).png', alt: 'Unhas rosa com decoração delicada' },
    { src: '/images/image (5).png', alt: 'Unhas decoradas artisticamente' },
    { src: '/images/WhatsApp Image 2026-03-14 at 20.27.05.jpeg', alt: 'Trabalho de micropigmentação' },
    { src: '/images/WhatsApp Image 2026-03-14 at 20.27.05 (1).jpeg', alt: 'Design de sobrancelhas' },
    { src: '/images/WhatsApp Image 2026-03-14 at 20.27.05 (2).jpeg', alt: 'Resultado de micropigmentação' },
    { src: '/images/WhatsApp Image 2026-03-14 at 20.27.05 (3).jpeg', alt: 'Sobrancelhas modeladas' },
    { src: '/images/WhatsApp Image 2026-03-12 at 17.36.39 (1).jpeg', alt: 'Trabalho de beleza' },
  ]

  return (
    <section id="galeria" className="py-20 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Galeria de <span className="text-rose-500">Trabalhos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Confira alguns dos nossos trabalhos e inspire-se
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-yellow-500 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages?.map?.((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedImage(image?.src ?? null)}
            >
              <Image
                src={image?.src ?? ''}
                alt={image?.alt ?? ''}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          )) ?? []}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-rose-400 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
              <Image
                src={selectedImage}
                alt="Imagem ampliada"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
