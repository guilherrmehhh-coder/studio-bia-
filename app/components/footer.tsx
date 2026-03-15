'use client'

import { Heart, Instagram, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-rose-50 to-rose-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-rose-500">Studio</span>{' '}
              <span className="text-yellow-600">Beatriz Cordeiro</span>
            </h3>
            <p className="text-gray-600">
              Realçando sua beleza natural com elegância e profissionalismo.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-800">Links Rápidos</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#inicio" className="text-gray-600 hover:text-rose-500 transition-colors">
                Início
              </a>
              <a href="#sobre" className="text-gray-600 hover:text-rose-500 transition-colors">
                Sobre
              </a>
              <a href="#servicos" className="text-gray-600 hover:text-rose-500 transition-colors">
                Serviços
              </a>
              <a href="#galeria" className="text-gray-600 hover:text-rose-500 transition-colors">
                Galeria
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-800">Contato</h4>
            <div className="flex flex-col space-y-3">
              <a
                href="https://wa.me/5511972200308"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>(11) 97220-0308</span>
              </a>
              <a
                href="https://www.instagram.com/studio_b_cordeiro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-pink-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span>@studio_b_cordeiro</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-rose-200 pt-8 mt-8">
          <p className="text-center text-gray-600 flex items-center justify-center space-x-2">
            <span>© 2026 Studio Beatriz Cordeiro. Feito com</span>
            <Heart className="w-4 h-4 text-rose-500 fill-current" />
            <span>para você.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
