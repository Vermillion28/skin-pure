import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import serumImage from "@/assets/product-serum.jpg";
import creamImage from "@/assets/product-cream.jpg";
import maskImage from "@/assets/product-mask.jpg";
import oilImage from "@/assets/product-oil.jpg";

const Products = () => {
  const products = [
    {
      title: "Sérum Hydratant",
      description: "Sérum à l'acide hyaluronique et extraits botaniques naturels pour une hydratation intense",
      price: "35€",
      image: serumImage,
    },
    {
      title: "Crème Nourrissante",
      description: "Crème visage à l'aloe vera et beurre de karité bio pour nourrir en profondeur",
      price: "42€",
      image: creamImage,
    },
    {
      title: "Masque Purifiant",
      description: "Masque à l'argile verte et huiles essentielles pour une peau purifiée",
      price: "28€",
      image: maskImage,
    },
    {
      title: "Huile Essentielle",
      description: "Mélange d'huiles essentielles bio pour régénérer et apaiser la peau",
      price: "38€",
      image: oilImage,
    },
    {
      title: "Sérum Anti-Âge",
      description: "Formule concentrée en antioxydants naturels et vitamine C",
      price: "48€",
      image: serumImage,
    },
    {
      title: "Crème Contour des Yeux",
      description: "Soin délicat au concombre et camomille pour le contour des yeux",
      price: "32€",
      image: creamImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-4">
              Nos Produits
            </h1>
            <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez notre gamme complète de cosmétiques naturels et écologiques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
