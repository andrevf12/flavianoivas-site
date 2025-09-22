import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-lg fixed w-full z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-5 px-8">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="FlaviaNoivas" className="h-12 w-12 rounded-full border-2 border-pink-700 shadow" />
          <span className="font-extrabold text-3xl text-pink-700 tracking-wide font-serif">FlaviaNoivas</span>
        </div>
        <nav className="flex gap-10 text-gray-700 font-medium text-lg">
          <Link href="/" className="hover:text-pink-700 transition-colors">Home</Link>
          <Link href="/vestidos" className="hover:text-pink-700 transition-colors">Vestidos</Link>
          <Link href="/sobre" className="hover:text-pink-700 transition-colors">Sobre</Link>
          <Link href="/contato" className="hover:text-pink-700 transition-colors">Contato</Link>
        </nav>
      </div>
    </header>
  );
}