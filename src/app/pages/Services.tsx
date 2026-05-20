import { Shirt, Users, Scissors, Palette, Sparkles, Camera } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function Services() {
  const services = [
    {
      icon: <Shirt className="w-12 h-12 text-[#D8BFD8]" />,
      title: "Custom Outfit Design",
      description: "Bring your vision to life with completely personalized outfit designs. From fabric selection to final stitching, we create pieces that are uniquely yours.",
      features: [
        "One-on-one design consultation",
        "Fabric and color selection guidance",
        "Multiple design iterations",
        "Perfect fit guarantee"
      ]
    },
    {
      icon: <Users className="w-12 h-12 text-[#D8BFD8]" />,
      title: "Group Outfit Design",
      description: "Perfect for bridesmaids, garba groups, or any coordinated event. We create matching or complementary outfits that maintain individual style.",
      features: [
        "Coordinated color schemes",
        "Individual measurements for each person",
        "Bulk order discounts",
        "Matching accessories options"
      ]
    },
    {
      icon: <Scissors className="w-12 h-12 text-[#D8BFD8]" />,
      title: "Alteration & Measurements",
      description: "Expert tailoring services to ensure the perfect fit. We handle alterations, adjustments, and custom measurements.",
      features: [
        "Professional measurement service",
        "Quick turnaround alterations",
        "Fitting adjustments",
        "Restyling of existing outfits"
      ]
    },
    {
      icon: <Palette className="w-12 h-12 text-[#D8BFD8]" />,
      title: "Personalized Color Options",
      description: "Our signature ombre pastel dyeing techniques create stunning color transitions. Choose your favorite hues or let us suggest combinations.",
      features: [
        "Custom color mixing",
        "Ombre and gradient effects",
        "Color matching services",
        "Pastel specialist techniques"
      ]
    },
    {
      icon: <Sparkles className="w-12 h-12 text-[#D8BFD8]" />,
      title: "Handcrafted Detailing",
      description: "Intricate embroidery, mirror work, sequins, and other handcrafted embellishments that make each piece special.",
      features: [
        "Hand embroidery work",
        "Mirror and bead work",
        "Custom embellishments",
        "Traditional and modern techniques"
      ]
    },
    {
      icon: <Camera className="w-12 h-12 text-[#D8BFD8]" />,
      title: "Festive/Photoshoot Styling",
      description: "Complete styling services for festivals, photoshoots, and special occasions. We help you look picture-perfect.",
      features: [
        "Outfit coordination",
        "Accessory selection",
        "Theme-based styling",
        "Photo session consultation"
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-[#B0E0E6] via-[#E6E6FA] to-[#FFE4CC] flex items-center justify-center">
        <div className="text-center z-10">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Services
          </h1>
          <p 
            className="text-lg md:text-xl text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Tailored Solutions for Your Fashion Needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex-shrink-0">
                  {service.icon}
                </div>
                <div className="flex-grow">
                  <h3 
                    className="text-2xl mb-3"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {service.title}
                  </h3>
                  <p 
                    className="text-gray-700 mb-4"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
              
              <ul className="space-y-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-600">
                    <span className="text-[#D8BFD8] mr-2 mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gradient-to-r from-[#FFE4CC] via-[#E6E6FA] to-[#B0E0E6] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl text-center mb-12"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Process
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <div className="w-16 h-16 bg-[#D8BFD8] rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                1
              </div>
              <h3 className="text-lg mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Consultation</h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Discuss your vision, preferences, and requirements
              </p>
            </div>
            
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <div className="w-16 h-16 bg-[#D8BFD8] rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                2
              </div>
              <h3 className="text-lg mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Design & Selection</h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Choose fabrics, colors, and finalize the design
              </p>
            </div>
            
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <div className="w-16 h-16 bg-[#D8BFD8] rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                3
              </div>
              <h3 className="text-lg mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Crafting</h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Expert tailoring and handcrafted detailing
              </p>
            </div>
            
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <div className="w-16 h-16 bg-[#D8BFD8] rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                4
              </div>
              <h3 className="text-lg mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Delivery</h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Final fitting and delivery of your perfect outfit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 
          className="text-3xl md:text-4xl text-center mb-12"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Why Choose Our Services
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <h3 className="text-xl mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Expert Craftsmanship
            </h3>
            <p className="text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Years of experience in traditional and modern ethnic wear design
            </p>
          </div>
          
          <div className="text-center p-6">
            <h3 className="text-xl mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Quality Materials
            </h3>
            <p className="text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Only premium fabrics and materials for lasting beauty
            </p>
          </div>
          
          <div className="text-center p-6">
            <h3 className="text-xl mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Timely Delivery
            </h3>
            <p className="text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
              We respect your schedule and ensure on-time completion
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#D8BFD8] to-[#B0E0E6] py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 
            className="text-3xl md:text-4xl mb-6 text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Ready to Get Started?
          </h2>
          <p 
            className="text-lg mb-8 text-white/90"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Contact us today to discuss your project and receive a personalized quote
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-white text-[#D8BFD8] hover:bg-gray-100"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
