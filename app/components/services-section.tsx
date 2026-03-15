'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Sparkles, Gem, Shield, Droplets, Footprints, Palette, MessageCircle } from 'lucide-react'

export default function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const services = [
    {
      icon: Gem,
      title: 'Alongamento em Vidro',
      description: 'Técnica exclusiva que proporciona unhas longas, resistentes e com brilho natural. Resultado impecável e duradouro.',
      color: 'from-rose-400 to-pink-500',
    },
    {
      icon: Sparkles,
      title: 'Banho de Gel',
      description: 'Especialidade da casa! Unhas perfeitas com acabamento brilhante, durabilidade e proteção para suas unhas naturais.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Blindagem',
      description: 'Proteção e fortalecimento para suas unhas naturais. Ideal para quem quer unhas saudáveis e bonitas no dia a dia.',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: Droplets,
      title: 'Esmaltação em Gel',
      description: 'Esmalte em gel de longa duração com acabamento perfeito. Diversas cores e acabamentos para combinar com seu estilo.',
      color: 'from-pink-400 to-rose-500',
    },
    {
      icon: Palette,
      title: 'Manicure Tradicional',
      description: 'Cuidado completo para suas mãos com cutículas, lixamento e esmaltação. Elegância e capricho em cada detalhe.',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: Footprints,
      title: 'Pedicure',
      description: 'Tratamento completo para seus pés com hidratação, cutículas e esmaltação. Cuide-se do topo à ponta dos pés.',
      color: 'from-orange-400 to-yellow-500',
    },
  ]

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Nossos <span className="text-rose-500">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Especialidades em unhas que realçam sua beleza e expressam sua personalidade
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-yellow-500 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services?.map?.((service, index) => {
            const IconComponent = service?.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                className="group relative bg-gradient-to-br from-rose-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service?.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {service?.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service?.description}
                </p>
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-200/30 to-yellow-200/30 rounded-full blur-2xl" />
              </motion.div>
            )
          }) ?? []}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://wa.me/5511972200308"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-green-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:bg-green-600 hover:shadow-2xl transition-all"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Agende Agora pelo WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
