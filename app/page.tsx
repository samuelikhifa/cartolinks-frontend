import { Navbar } from '@/components/Navbar';
import { HeroCarousel } from '@/components/HeroCarousel';
import { GenerateSection } from '@/components/GenerateSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container py-8">
          <HeroCarousel />
          <GenerateSection />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

