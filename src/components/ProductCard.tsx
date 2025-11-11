import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
}

const ProductCard = ({ title, description, price, image }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 animate-scale-in">
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <CardContent className="pt-6">
        <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="font-inter text-muted-foreground text-sm">
          {description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <span className="font-inter text-2xl font-semibold text-primary">
          {price}
        </span>
        <Button variant="default" className="bg-primary hover:bg-primary/90">
          Ajouter
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
