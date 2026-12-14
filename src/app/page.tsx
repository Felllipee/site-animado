import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Demo from "@/components/sections/Demo";
import DownloadApp from "@/components/sections/DownloadApp";
import HowItWorks from "@/components/sections/HowItWorks";
import Benefits from "@/components/sections/Benefits";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FastLinkAdmin from "@/components/sections/FastLinkAdmin";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { getTrendingMovies, getTrendingSeries } from "@/lib/tmdb";

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  const trendingSeries = await getTrendingSeries();

  return (
    <main className="flex-1">
      <Navbar />
      <SectionWrapper movies={trendingMovies} index={0}><Hero /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={1}><Stats /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={2}><Demo movies={trendingMovies} series={trendingSeries} /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={3}><DownloadApp /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={4}><HowItWorks /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={5}><Benefits /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={6}><Pricing /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={7}><Testimonials /></SectionWrapper>
      <SectionWrapper movies={trendingMovies} index={8}><FAQ /></SectionWrapper>
      
      {/* Final CTA Section */}
      <SectionWrapper movies={trendingMovies} index={9}>
        <section className="bg-transparent py-32 relative z-10 border-t border-white/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 font-outfit">
                Assine Agora e Comece a <br className="hidden md:block" />Sua Experiência
              </h2>
              <p className="text-xl text-gray-400 mb-10">
                Entretenimento sem limites está a apenas um clique de distância. Junte-se a milhares de assinantes satisfeitos.
              </p>
              <a 
                href="https://wa.me/5511953390946?text=Ol%C3%A1%21%20Quero%20fazer%20o%20teste%20gr%C3%A1tis%20do%20FastPlayer." 
                target="_blank"
                rel="noreferrer"
                className="btn-netflix px-12 py-5 rounded-xl text-xl font-medium inline-block shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
              >
                Começar Agora
              </a>
              <p className="mt-6 text-gray-500 font-medium">Sem compromisso. Cancele quando quiser.</p>
            </div>
          </div>
        </section>
      </SectionWrapper>

      <Footer />
      <FastLinkAdmin />
    </main>
  );
}
