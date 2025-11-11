import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

const BlogCard = ({ title, excerpt, date, image }: BlogCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer animate-fade-in">
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
          <Calendar size={16} />
          <span className="font-inter">{date}</span>
        </div>
        <h3 className="font-playfair text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="font-inter text-muted-foreground text-sm line-clamp-3">
          {excerpt}
        </p>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
