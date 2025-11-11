import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import wellnessImage from "@/assets/blog-wellness.jpg";
import ingredientsImage from "@/assets/blog-ingredients.jpg";

const Blog = () => {
  const articles = [
    {
      title: "5 Rituels Beauté pour une Peau Éclatante",
      excerpt: "Découvrez nos conseils pour établir une routine beauté naturelle et efficace qui sublimera votre peau au quotidien. Des gestes simples pour des résultats visibles.",
      date: "15 Mars 2024",
      image: wellnessImage,
    },
    {
      title: "Les Bienfaits des Ingrédients Naturels",
      excerpt: "L'aloe vera, l'huile de jojoba, le beurre de karité... Explorez les vertus exceptionnelles des ingrédients naturels dans nos formulations et leurs bienfaits pour votre peau.",
      date: "8 Mars 2024",
      image: ingredientsImage,
    },
    {
      title: "Comment Choisir son Sérum Visage",
      excerpt: "Guide complet pour sélectionner le sérum adapté à votre type de peau et à vos besoins spécifiques. Tout savoir sur les actifs naturels et leur utilisation.",
      date: "1 Mars 2024",
      image: wellnessImage,
    },
    {
      title: "Routine Beauté Minimaliste et Efficace",
      excerpt: "Simplifiez votre routine beauté avec notre approche minimaliste. Moins de produits, plus d'efficacité, et toujours 100% naturel pour une peau rayonnante.",
      date: "22 Février 2024",
      image: ingredientsImage,
    },
    {
      title: "L'Importance du Nettoyage de Peau",
      excerpt: "Le nettoyage est la base d'une belle peau. Découvrez pourquoi c'est essentiel et comment bien nettoyer votre visage avec des produits naturels doux et respectueux.",
      date: "15 Février 2024",
      image: wellnessImage,
    },
    {
      title: "Cosmétiques Bio vs Naturels: Quelle Différence?",
      excerpt: "Démêlez le vrai du faux et comprenez les certifications, labels et différences entre cosmétiques bio et naturels pour faire des choix éclairés.",
      date: "8 Février 2024",
      image: ingredientsImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-4">
              Blog Bien-Être
            </h1>
            <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
              Conseils beauté, astuces naturelles et actualités du monde de la cosmétique bio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <BlogCard key={index} {...article} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
