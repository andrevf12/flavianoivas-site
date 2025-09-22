export default function Footer() {
  return (
    <footer className="bg-pink-700 text-white pt-10 pb-6 mt-16 shadow-inner">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <span className="font-semibold text-lg">
            &copy; {new Date().getFullYear()} Ateliê Flávia Vasco
          </span>
          <span className="hidden md:inline-block mx-4 border-l border-pink-200 h-6"></span>
          <span className="text-sm opacity-80">Feito com carinho no Brasil</span>
        </div>
        <div className="flex gap-6 mt-6 md:mt-0">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-pink-200 transition"
          >
            <svg width="20" height="20" fill="currentColor" className="inline-block">
              <path d="M7 2C4.243 2 2 4.243 2 7v6c0 2.757 2.243 5 5 5h6c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm0 2h6c1.654 0 3 1.346 3 3v6c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3zm3 2a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.5a1 1 0 100 2 1 1 0 000-2z"/>
            </svg>
            Instagram
          </a>
          <a
            href="mailto:contato@atelieflaviavasco.com"
            className="flex items-center gap-2 hover:text-pink-200 transition"
          >
            <svg width="20" height="20" fill="currentColor" className="inline-block">
              <path d="M2.94 4.94A2 2 0 014 4h12a2 2 0 011.06.94l-7.06 5.29-7.06-5.29zM2 6.8V16a2 2 0 002 2h12a2 2 0 002-2V6.8l-7.29 5.46a1 1 0 01-1.42 0L2 6.8z"/>
            </svg>
            E-mail
          </a>
          <a
            href="https://wa.me/553197749165"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-pink-200 transition"
          >
            <svg width="20" height="20" fill="currentColor" className="inline-block">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.029-.967-.272-.099-.471-.148-.67.15-.198.297-.767.967-.94 1.166-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.297.298-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.075.149.198 2.099 3.205 5.077 4.378.711.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.075-.124-.272-.198-.57-.347z"/>
            </svg>
            WhatsApp
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rua+coronel+Antônio+Pereira+de+matos+451+bairro+Regina"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-pink-200 transition"
          >
            <svg width="20" height="20" fill="currentColor" className="inline-block">
              <path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 9 7 9s7-3.75 7-9c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 10 6a2.5 2.5 0 0 1 0 5.5z"/>
            </svg>
            Localização
          </a>
        </div>
      </div>
    </footer>
  );
}