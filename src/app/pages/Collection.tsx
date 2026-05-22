import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

type Category = "All" | "Pastel" | "Festive" | "Garba" | "Indo-Western" | "Bridesmaid";

interface OutfitItem {
  id: number;
  title: string;
  category: Category;
  color: string;
  fabric: string;
  image: string;
  price?: string;
}

export function Collection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const categories: Category[] = ["All", "Pastel", "Festive", "Garba", "Indo-Western", "Bridesmaid"];

  const outfits: OutfitItem[] = [
    {
      id: 1,
      title: "Pastel Pink Lehenga",
      category: "Pastel",
      color: "Blush Pink",
      fabric: "Georgette with Net Dupatta",
      image: "../../../public/778A4943.JPG",
      price: "₹2,999"
    },
    {
      id: 2,
      title: "Lavender Bridesmaid Ensemble",
      category: "Bridesmaid",
      color: "Lavender",
      fabric: "Premium Chiffon",
      image: "../../../public/778A4953.JPG",
      price: "₹2,999"
    },
    {
      id: 3,
      title: "Garba Chaniya Choli",
      category: "Garba",
      color: "Multi-color Ombre",
      fabric: "Cotton with Mirror Work",
      image: "../../../public/778A5522.JPG",
      price: "₹2,999"
    },
    {
      id: 4,
      title: "Mint Green Anarkali",
      category: "Indo-Western",
      color: "Mint Green",
      fabric: "Rayon with Embroidery",
      image: "../../../public/778A4951.JPG",
      price: "₹2,999"
    },
    {
      id: 5,
      title: "Festive Saree Set",
      category: "Festive",
      color: "Peach Orange",
      fabric: "Silk with Gold Detailing",
      image: "../../../public/778A4957.JPG",
      price: "₹2,999"
    },
    {
      id: 6,
      title: "Baby Blue Kurti Set",
      category: "Pastel",
      color: "Baby Blue",
      fabric: "Cotton Blend",
      image: "../../../public/778A4947.JPG",
      price: "₹2,999"
    },
    {
      id: 7,
      title: "Aqua Indo-Western Gown",
      category: "Indo-Western",
      color: "Aqua Blue",
      fabric: "Georgette with Sequins",
      image: "../../../public/778A5550.JPG",
      price: "₹2,999"
    },
    // {
    //   id: 8,
    //   title: "Festive Sharara Set",
    //   category: "Festive",
    //   color: "Golden Beige",
    //   fabric: "Net with Heavy Embroidery",
    //   image: "../../../public/778A5013.JPG",
    //   price: "₹11,999"
    // }
  ];

  const filteredOutfits = selectedCategory === "All" 
    ? outfits 
    : outfits.filter(outfit => outfit.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-[#FFE4CC] via-[#D8BFD8] to-[#B0E0E6] flex items-center justify-center">
        <div className="text-center z-10">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Collection
          </h1>
          <p 
            className="text-lg md:text-xl text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Discover Your Perfect Outfit
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              className={
                selectedCategory === category
                  ? "bg-[#D8BFD8] hover:bg-[#C8AFD8] text-white"
                  : "border-[#D8BFD8] text-[#D8BFD8] hover:bg-[#D8BFD8] hover:text-white"
              }
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {category}
            </Button>
          ))}
        </div>
      </section>

      {/* Collection Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredOutfits.map((outfit) => (
            <div 
              key={outfit.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={outfit.image}
                  alt={outfit.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
              </div>
              
              <div className="p-5">
                <h3 
                  className="text-lg mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {outfit.title}
                </h3>
                
                <div className="space-y-1 mb-4 text-sm text-gray-600" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  <p><span className="font-medium">Color:</span> {outfit.color}</p>
                  <p><span className="font-medium">Fabric:</span> {outfit.fabric}</p>
                  {outfit.price && (
                    <p className="text-[#D8BFD8] text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {outfit.price}
                    </p>
                  )}
                </div>
                
                <Link to="/contact">
                  <Button 
                    className="w-full bg-[#D8BFD8] hover:bg-[#C8AFD8] text-white"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="bg-gradient-to-r from-[#E6E6FA] to-[#FFE4CC] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 
            className="text-3xl md:text-4xl mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Don't See What You're Looking For?
          </h2>
          <p 
            className="text-lg mb-8 text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            We specialize in custom designs tailored to your exact requirements
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-[#D8BFD8] hover:bg-[#C8AFD8] text-white"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Request Custom Design
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
