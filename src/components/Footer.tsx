export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-black tracking-tighter italic flex items-center gap-2">
          <span className="text-[#ccff00]">LEZIRIA</span> FITNESS
        </div>
        
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Leziria Fitness. Todos os direitos reservados.
        </div>
        
        <div className="flex gap-6 text-sm font-medium text-gray-400 uppercase tracking-wider">
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Termos</a>
        </div>
      </div>
    </footer>
  );
}
