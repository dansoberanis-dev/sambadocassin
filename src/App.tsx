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
import { GaleriaPage } from './components/GaleriaPage';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { MusicPlayer } from './components/MusicPlayer';
import { AgendaProvider } from './contexts/AgendaContext';
import { SHOW_WEEKEND_RECAP } from './utils/helpers';

/**
 * O caminho /galeria abre a página independente; a rota principal mantém a home.
 */
export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (currentPath === '/galeria') return <GaleriaPage />;

  return (
    <AgendaProvider>
      <div className="overflow-x-clip">
        <Preloader />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Agenda />
          {/* Mantido pronto para reativar quando houver conteúdo para o resumo. */}
          {SHOW_WEEKEND_RECAP && <ResumoFimDeSemana />}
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
