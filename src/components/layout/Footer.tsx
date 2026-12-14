export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 font-outfit">
              <span className="text-primary">Fast</span>Player
            </h3>
            <p className="text-gray-400 text-sm">
              O melhor serviço de IPTV para toda a família.
            </p>
            <div className="flex space-x-4 mt-6">
              {/* Social Icons (using simple SVGs or placeholders, you can add FontAwesome later if desired) */}
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition">
                <span className="sr-only">Facebook</span>
                f
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition">
                <span className="sr-only">Instagram</span>
                ig
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 font-outfit text-white">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-white transition">Início</a></li>
              <li><a href="#demo" className="hover:text-white transition">Demonstração</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">Como Funciona</a></li>
              <li><a href="#plans" className="hover:text-white transition">Planos</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 font-outfit text-white">Suporte</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="https://wa.me/5511953390946?text=Ol%C3%A1%21%20Preciso%20de%20ajuda%20com%20o%20FastPlayer." className="hover:text-white transition">Central de Ajuda</a></li>
              <li><a href="#faq" className="hover:text-white transition">Perguntas Frequentes</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 font-outfit text-white">Contato</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>fastplayerstriming@gmail.com</li>
              <li>(11) 95339-0946</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} FastPlayer. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition">Termos de Uso</a>
            <a href="#" className="text-gray-500 hover:text-white transition">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
