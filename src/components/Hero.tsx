import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(237,163,87,0.1),transparent_50%)]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance leading-[0.95] tracking-tight">
            Essentials for
            <span className="block text-primary">Mindful Living</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Discover thoughtfully crafted objects that bring beauty and intention to everyday moments.
          </p>
          
          <Button 
            onClick={scrollToProducts}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-6 text-base transition-all hover:scale-105"
          >
            Explore Collection
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
