import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { X } from "lucide-react";

type GalleryCategory = "All" | "Group" | "Details" | "Individual" | "Photoshoot";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: GalleryCategory;
}

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const categories: GalleryCategory[] = ["All", "Group", "Details", "Individual", "Photoshoot"];

  const images: GalleryImage[] = [
    {
      id: 1,
      src: "../../../public/778A5579.JPG",
      alt: "Group Fashion Models",
      category: "Group"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1731504799594-d396af7e9920?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwZGV0YWlsJTIwZmFicmljJTIwY2xvc2V1cHxlbnwxfHx8fDE3NzE5MDg5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Embroidery Detail",
      category: "Details"
    },
    {
      id: 3,
      src: "../../../public/778A4943.JPG",
      alt: "Wedding Outfit",
      category: "Individual"
    },
    {
      id: 4,
      src: "../../../public/778A5522.JPG",
      alt: "Designer Dress Photoshoot",
      category: "Photoshoot"
    },
    {
      id: 5,
      src: "../../../public/778A4947.JPG",
      alt: "Pastel Pink Lehenga",
      category: "Individual"
    },
    {
      id: 6,
      src: "../../../public/778A5765.JPG",
      alt: "Garba Collection",
      category: "Group"
    },
    {
      id: 7,
      src: "../../../public/778A4957.JPG",
      alt: "Handcrafted Details",
      category: "Individual"
    },
    {
      id: 8,
      src: "../../../public/778A5550.JPG",
      alt: "Elegant Pastel Outfit",
      category: "Photoshoot"
    },
    {
      id: 9,
      src: "../../../public/778A5419.JPG",
      alt: "Bridesmaid Collection",
      category: "Group"
    },
    {
      id: 10,
      src: "../../../public/778A4951.JPG",
      alt: "Festive Collection",
      category: "Individual"
    },
    {
      id: 11,
      src: "../../../public/778A5206.JPG",
      alt: "Anarkali Design",
      category: "Photoshoot"
    },
    {
      id: 12,
      src: "../../../public/778A4953.JPG",
      alt: "Pastel Ethnic Collection",
      category: "Individual"
    }
  ];

  const filteredImages = selectedCategory === "All" 
    ? images 
    : images.filter(image => image.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-[#B0E0E6] via-[#D8BFD8] to-[#FFE4CC] flex items-center justify-center">
        <div className="text-center z-10">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Gallery
          </h1>
          <p 
            className="text-lg md:text-xl text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Explore Our Beautiful Creations
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition-colors ${
                selectedCategory === category
                  ? "bg-[#D8BFD8] text-white"
                  : "bg-white border-2 border-[#D8BFD8] text-[#D8BFD8] hover:bg-[#D8BFD8] hover:text-white"
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image) => (
            <div 
              key={image.id}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setSelectedImage(image)}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <p 
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-center px-4"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-[#D8BFD8] transition-colors"
          >
            <X size={32} />
          </button>
          <div className="max-w-5xl max-h-[90vh] overflow-hidden">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-full object-contain"
            />
            <p 
              className="text-white text-center mt-4 text-lg"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {selectedImage.alt}
            </p>
          </div>
        </div>
      )}

      {/* Description Section */}
      <section className="bg-gradient-to-r from-[#E6E6FA] to-[#FFE4CC] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 
            className="text-3xl md:text-4xl mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Capture Your Moments
          </h2>
          <p 
            className="text-lg text-gray-700 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Each piece in our gallery represents hours of careful craftsmanship, from intricate embroidery 
            to perfectly dyed pastel fabrics. Our collection showcases group outfits, individual designs, 
            detailed close-ups of our handwork, and photoshoot-ready creations.
          </p>
          <p 
            className="text-lg text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Want to be featured in our gallery? Order your custom outfit today!
          </p>
        </div>
      </section>
    </div>
  );
}
