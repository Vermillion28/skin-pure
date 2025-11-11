import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Leaf, Heart, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-pureskin.jpg";
import serumImage from "@/assets/product-serum.jpg";
import creamImage from "@/assets/product-cream.jpg";
import maskImage from "@/assets/product-mask.jpg";

const Index = () => {
  const featuredProducts = [
    {
      title: "Sérum Hydratant",
      description: "Sérum à l'acide hyaluronique et extraits botaniques naturels",
      price: "35€",
      image: serumImage,
    },
    {
      title: "Crème Nourrissante",
      description: "Crème visage à l'aloe vera et beurre de karité bio",
      price: "42€",
      image: creamImage,
    },
    {
      title: "Masque Purifiant",
      description: "Masque à l'argile verte et huiles essentielles",
      price: "28€",
      image: maskImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 text-center max-w-4xl px-4 animate-fade-in">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-foreground mb-6">
            La Beauté Naturelle
            <br />
            <span className="text-primary">à l'État Pur</span>
          </h1>
          <p className="font-inter text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Découvrez nos cosmétiques naturels, écologiques et respectueux de votre peau
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-inter text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Découvrir nos produits
          </Button>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 animate-slide-up">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-primary" size={32} />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                100% Naturel
              </h3>
              <p className="font-inter text-muted-foreground">
                Ingrédients naturels et biologiques soigneusement sélectionnés
              </p>
            </div>
            <div className="text-center p-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-primary" size={32} />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                Respectueux
              </h3>
              <p className="font-inter text-muted-foreground">
                Non testé sur les animaux et respectueux de l'environnement
              </p>
            </div>
            <div className="text-center p-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-primary" size={32} />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                Efficace
              </h3>
              <p className="font-inter text-muted-foreground">
                Formules concentrées pour des résultats visibles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nos Produits Phares
            </h2>
            <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
              Une sélection de nos meilleurs produits pour prendre soin de votre peau naturellement
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8"
            >
              Voir tous les produits
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
