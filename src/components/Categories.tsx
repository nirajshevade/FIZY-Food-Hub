import { Card } from "@/components/ui/card";
import { Pizza, Coffee, Salad, IceCream, Beef, Cookie } from "lucide-react";

const Categories = () => {
  const categories = [
    { icon: Pizza, name: "Pizza", color: "from-red-500 to-orange-500" },
    { icon: Beef, name: "Burgers", color: "from-yellow-500 to-orange-600" },
    { icon: Salad, name: "Healthy", color: "from-green-500 to-emerald-600" },
    { icon: Coffee, name: "Coffee", color: "from-amber-700 to-amber-900" },
    { icon: IceCream, name: "Desserts", color: "from-pink-500 to-rose-500" },
    { icon: Cookie, name: "Bakery", color: "from-orange-400 to-yellow-500" },
  ];

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-foreground mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.name}
                className="p-6 cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border group"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="font-medium text-foreground">{category.name}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
