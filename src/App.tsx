import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Agenda } from './components/Agenda';
import { ResumoFimDeSemana } from './components/ResumoFimDeSemana';
import { Lancamento } from './components/Lancamento';
import { Discografia } from './components/Discografia';
import { Bio } from './components/Bio';
import { Instagram } from './components/Instagram';
import { Contrate } from './components/Contrate';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { MusicPlayer } from './components/MusicPlayer';
import { AgendaProvider } from './contexts/AgendaContext';

/**
 * Site do grupo — estrutura inspirada em pericles.com.br:
 * Capa → Agenda → Resumo → Lançamento → Discografia → Bio → Instagram/Galeria → Contrate
 *
 * 👉 Para editar textos, shows, fotos e contatos, abra: src/data/config.ts
 */
export default function App() {
  return (
    <AgendaProvider>
      <div className="overflow-x-clip">
        <Preloader />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Agenda />
          <ResumoFimDeSemana />
          <Lancamento />
          <Discografia />
          <Bio />
          <Instagram />
          <Contrate />
        </main>
        <Footer />
        <FloatingButtons />
        <MusicPlayer />
      </div>
    </AgendaProvider>
  );
}
