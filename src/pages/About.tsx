import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Leaf, Heart, Globe, Sparkles } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: "Ingrédients Naturels",
      description: "Nous sélectionnons uniquement des ingrédients naturels et biologiques de la plus haute qualité, cultivés dans le respect de l'environnement.",
    },
    {
      icon: Heart,
      title: "Éthique Animale",
      description: "Tous nos produits sont cruelty-free. Nous refusons catégoriquement les tests sur les animaux et privilégions les alternatives éthiques.",
    },
    {
      icon: Globe,
      title: "Écologie",
      description: "Notre engagement environnemental se reflète dans nos emballages recyclables et notre processus de fabrication éco-responsable.",
    },
    {
      icon: Sparkles,
      title: "Efficacité Prouvée",
      description: "Nos formules sont développées avec soin pour garantir des résultats visibles tout en respectant l'équilibre naturel de votre peau.",
    },
  ];

  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Introduction */}
          <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-6">
              Notre Histoire
            </h1>
            <p className="font-inter text-lg text-muted-foreground leading-relaxed mb-6">
              PureSkin est née d'une passion pour la beauté naturelle et d'une conviction profonde : 
              prendre soin de sa peau ne devrait jamais compromettre notre santé ou notre planète.
            </p>
            <p className="font-inter text-lg text-muted-foreground leading-relaxed">
              Depuis notre création, nous nous engageons à développer des cosmétiques qui allient 
              efficacité, naturalité et respect de l'environnement. Chaque produit est une célébration 
              des bienfaits de la nature.
            </p>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
              Nos Valeurs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div 
                    key={index} 
                    className="p-8 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="text-primary" size={28} />
                    </div>
                    <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="font-inter text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Commitment */}
          <div className="max-w-4xl mx-auto bg-sage-light/30 rounded-3xl p-8 md:p-12 animate-scale-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center text-foreground mb-6">
              Notre Engagement
            </h2>
            <div className="space-y-4 font-inter text-muted-foreground">
              <p className="leading-relaxed">
                <span className="font-semibold text-primary">95% d'ingrédients naturels</span> minimum 
                dans chacune de nos formulations, avec une traçabilité complète de nos matières premières.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-primary">Emballages éco-conçus</span> : verre recyclable, 
                carton FSC, et réduction maximale des plastiques.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-primary">Production locale</span> pour minimiser notre 
                empreinte carbone et soutenir l'économie locale.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-primary">Transparence totale</span> sur la composition 
                de nos produits et nos processus de fabrication.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
