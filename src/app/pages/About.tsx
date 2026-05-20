import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Award, Users, Palette, Scissors } from "lucide-react";

export function About() {
  const whyChooseUs = [
    {
      icon: <Scissors className="w-10 h-10 text-[#D8BFD8]" />,
      title: "Custom Stitching",
      description: "Every outfit is tailored to your exact measurements and preferences"
    },
    {
      icon: <Award className="w-10 h-10 text-[#D8BFD8]" />,
      title: "Handcrafted Work",
      description: "Intricate detailing and premium craftsmanship in every piece"
    },
    {
      icon: <Palette className="w-10 h-10 text-[#D8BFD8]" />,
      title: "Ombre Pastel Colors",
      description: "Unique dyeing techniques creating stunning color transitions"
    },
    {
      icon: <Users className="w-10 h-10 text-[#D8BFD8]" />,
      title: "Unique Designer Outfits",
      description: "One-of-a-kind designs that reflect your personal style"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-[#E6E6FA] via-[#FFE4CC] to-[#B0E0E6] flex items-center justify-center">
        <div className="text-center z-10">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            About Us
          </h1>
          <p 
            className="text-lg md:text-xl text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Crafting Dreams into Fashion
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 
              className="text-3xl md:text-4xl mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Brand Story
            </h2>
            <div className="space-y-4 text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <p className="leading-relaxed">
                N & A ART OF DESIGN is a creative fashion brand specializing in pastel-themed 
                indo-western outfits. We blend tradition with modern silhouettes to create 
                graceful, youthful, and unique designs.
              </p>
              <p className="leading-relaxed">
                Our journey began with a passion for bringing together the elegance of traditional 
                Indian wear with contemporary fashion sensibilities. Each piece we create is a 
                testament to our commitment to quality, artistry, and personalization.
              </p>
              <p className="leading-relaxed">
                We believe that clothing is more than just fabric – it's an expression of 
                personality, celebration of culture, and a canvas for artistic expression.
              </p>
            </div>
          </div>
          
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1763400234383-8b9ecbb9c043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kY3JhZnRlZCUyMGZhYnJpYyUyMGVtYnJvaWRlcnl8ZW58MXx8fHwxNzcxOTA4ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Handcrafted Fashion"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="bg-gradient-to-r from-[#FFE4CC] to-[#E6E6FA] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl text-center mb-12"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Vision
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 text-center">
              <h3 
                className="text-xl mb-3"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Modern Ethnic Fusion
              </h3>
              <p 
                className="text-gray-700"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Seamlessly blending traditional Indian aesthetics with contemporary design elements
              </p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 text-center">
              <h3 
                className="text-xl mb-3"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Premium Handcrafted Designs
              </h3>
              <p 
                className="text-gray-700"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Every piece is carefully crafted with attention to detail and superior quality
              </p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 text-center">
              <h3 
                className="text-xl mb-3"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Custom-Made Fashion
              </h3>
              <p 
                className="text-gray-700"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Personalized creations tailored to your unique style and preferences
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 
          className="text-3xl md:text-4xl text-center mb-12"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Why Choose Us
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((item, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-lg hover:bg-[#F5F5F5] transition-colors"
            >
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>
              <h3 
                className="text-lg mb-2"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {item.title}
              </h3>
              <p 
                className="text-gray-700 text-sm"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-gradient-to-br from-[#B0E0E6] to-[#D8BFD8] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl text-center mb-12 text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Core Values
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Quality First</h3>
              <p>We never compromise on the quality of fabrics, materials, or craftsmanship</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Personalization</h3>
              <p>Each client receives individual attention and customized solutions</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Innovation</h3>
              <p>Constantly exploring new designs, techniques, and color combinations</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Timely Delivery</h3>
              <p>Respecting your time and ensuring your outfit is ready when promised</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
