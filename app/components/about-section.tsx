'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Award, Heart, Star } from 'lucide-react'

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const features = [
    { icon: Award, text: 'Profissional Certificada' },
    { icon: Heart, text: 'Atendimento Personalizado' },
    { icon: Star, text: 'Produtos de Alta Qualidade' },
  ]

  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Conheça o <span className="text-rose-500">Studio Beatriz Cordeiro</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-yellow-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/Foto de Perfil WhatsApp Tribal.png"
                alt="Beatriz Cordeiro"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-rose-400 to-yellow-400 rounded-full blur-3xl opacity-30" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-800">
              Beatriz Cordeiro
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Bem-vinda ao Studio Beatriz Cordeiro! Sou Designer de Unhas e Manicure com mais de 5 anos de experiência no mercado, especializada nas mais variadas técnicas para realçar a beleza das suas mãos e pés.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Minha especialidade é o Banho de Gel e o Alongamento em Vidro, técnicas que proporcionam unhas impecáveis, duradouras e com acabamento perfeito.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              No meu estúdio, você encontrará um ambiente acolhedor, produtos de primeira linha e um atendimento que valoriza sua individualidade. Cada procedimento é realizado com dedicação e carinho para garantir resultados que superem suas expectativas.
            </p>

            {/* Features */}
            <div className="grid gap-4 pt-6">
              {features?.map?.((feature, index) => {
                const IconComponent = feature?.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                  >
                    {IconComponent && <IconComponent className="w-8 h-8 text-rose-500" />}
                    <span className="text-gray-700 font-medium text-lg">{feature?.text}</span>
                  </motion.div>
                )
              }) ?? []}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
