'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Clock, Phone, Instagram } from 'lucide-react'

export default function LocationSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Rua Diva, 319 - Pq Santo Antônio - Guarulhos - SP, CEP 07062-040',
      highlight: 'BLOCO M 13',
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      content: 'Com hora marcada — de acordo com a preferência do cliente',
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      content: '(11) 97220-0308',
      link: 'https://wa.me/5511972200308',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      content: '@studio_b_cordeiro',
      link: 'https://www.instagram.com/studio_b_cordeiro',
    },
  ]

  return (
    <section id="localizacao" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Onde nos <span className="text-rose-500">Encontrar</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Visite nosso estúdio e conheça nosso espaço acolhedor
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-yellow-500 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {contactInfo?.map?.((info, index) => {
              const IconComponent = info?.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-gradient-to-br from-rose-50 to-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg mb-1">{info?.title}</h3>
                      {info?.link ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-rose-500 hover:text-rose-600 transition-colors"
                        >
                          {info?.content}
                        </a>
                      ) : (
                        <p className="text-gray-600">{info?.content}</p>
                      )}
                      {info?.highlight && (
                        <p className="mt-2 inline-block bg-rose-500 text-white font-bold px-3 py-1 rounded-lg text-sm tracking-wide">
                          {info.highlight}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            }) ?? []}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.123456789!2d-46.5330!3d-23.4640!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDI3JzUwLjQiUyA0NsKwMzEnNTguOCJX!5e0!3m2!1spt-BR!2sbr!4v1647453282193!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do Studio Beatriz Cordeiro"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
