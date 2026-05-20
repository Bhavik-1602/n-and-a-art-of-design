import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sparkles, Heart, Palette } from "lucide-react";
import { Button } from "../components/ui/button";
import { Testimonials } from "../components/Testimonials";

export function Home() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-[#D8BFD8]" />,
      title: "Custom Stitching",
      description: "Personalized designs tailored to your measurements and preferences"
    },
    {
      icon: <Heart className="w-8 h-8 text-[#D8BFD8]" />,
      title: "Handcrafted Work",
      description: "Each piece is carefully crafted with attention to detail"
    },
    {
      icon: <Palette className="w-8 h-8 text-[#D8BFD8]" />,
      title: "Ombre Pastel Colors",
      description: "Unique dyeing techniques creating beautiful color gradients"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[85vh] flex items-center justify-center bg-gradient-to-br from-[#E6E6FA] via-[#FFE4CC] to-[#B0E0E6]">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="../../../public/778A5579.JPG"
            alt="N & A Art of Design Fashion"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl mb-6 text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Where Art Meets Fashion
          </h1>
          <p 
            className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Pastel Elegance. Modern Ethnic Wear.
          </p>
          <p 
            className="text-base md:text-lg mb-10 text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Handcrafted Fashion for Every Beautiful Moment
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/collection">
              <Button 
                size="lg" 
                className="bg-[#D8BFD8] hover:bg-[#C8AFD8] text-white px-8 py-6"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Explore Collection
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-[#D8BFD8] text-[#D8BFD8] hover:bg-[#D8BFD8] hover:text-white px-8 py-6"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Custom Order
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 
            className="text-3xl md:text-4xl mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            N & A ART OF DESIGN
          </h2>
          <p 
            className="text-lg text-gray-700 leading-relaxed"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Brings modern ethnic fashion with pastel elegance, handcrafted detailing, and premium festive wear. 
            We blend tradition with contemporary silhouettes to create graceful, youthful, and unique designs 
            that celebrate your special moments.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gradient-to-r from-[#FFE4CC] via-[#E6E6FA] to-[#B0E0E6] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl text-center mb-12"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Why Choose Us
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 
                  className="text-xl mb-3"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-gray-700"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Featured Collections Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 
          className="text-3xl md:text-4xl text-center mb-12"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Our Collections
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="relative h-80 rounded-lg overflow-hidden group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1769275061088-85697a30ee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwaW5kaWFuJTIwd29tYW4lMjBwYXN0ZWwlMjBkcmVzc3xlbnwxfHx8fDE3NzE5MDg4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Pastel Collection"
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <h3 
                className="text-white text-2xl"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Pastel Collection
              </h3>
            </div>
          </div>
          
          <div className="relative h-80 rounded-lg overflow-hidden group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1662902486484-bdeaed20998b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZGlhbiUyMGt1cnRhJTIwY29sb3JmdWx8ZW58MXx8fHwxNzcxOTA4ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Festive Wear"
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <h3 
                className="text-white text-2xl"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Festive Wear
              </h3>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Link to="/collection">
            <Button 
              size="lg" 
              className="bg-[#D8BFD8] hover:bg-[#C8AFD8] text-white"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              View All Collections
            </Button>
          </Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-br from-[#E6E6FA] to-[#D8BFD8] py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 
            className="text-3xl md:text-4xl mb-6 text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Ready to Create Your Perfect Outfit?
          </h2>
          <p 
            className="text-lg mb-8 text-white/90"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Get in touch with us to discuss your custom design
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-white text-[#D8BFD8] hover:bg-gray-100"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}