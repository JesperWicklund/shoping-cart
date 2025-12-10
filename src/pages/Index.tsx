import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Cart from '@/components/Cart';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16 md:pt-20">
        <Hero />
        <ProductGrid />
      </main>
      <Cart />
      
      <footer className="bg-secondary py-12 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 LUME. Portfolio demonstration project.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
