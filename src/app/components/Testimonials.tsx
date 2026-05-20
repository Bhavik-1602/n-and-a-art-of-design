import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  occasion: string;
}

export function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      comment: "Absolutely loved my custom lehenga! The pastel colors were exactly what I wanted. The team was so patient with all my requests.",
      occasion: "Wedding"
    },
    {
      id: 2,
      name: "Anjali Patel",
      rating: 5,
      comment: "Got matching outfits for my entire garba group. Everyone received so many compliments! The quality is outstanding.",
      occasion: "Navratri"
    },
    {
      id: 3,
      name: "Sneha Reddy",
      rating: 5,
      comment: "The handwork and embroidery details are simply beautiful. Worth every penny! Highly recommend for bridesmaid outfits.",
      occasion: "Bridesmaid Outfit"
    },
    {
      id: 4,
      name: "Riya Gupta",
      rating: 5,
      comment: "Perfect fit and beautiful ombre colors. The team understood my vision completely and delivered beyond expectations!",
      occasion: "Reception"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <h2 
        className="text-3xl md:text-4xl text-center mb-12"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        What Our Clients Say
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((testimonial) => (
          <div 
            key={testimonial.id}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="flex mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>
            
            <p 
              className="text-gray-700 mb-4 italic"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              "{testimonial.comment}"
            </p>
            
            <div className="border-t pt-4">
              <p 
                className="font-medium"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {testimonial.name}
              </p>
              <p 
                className="text-sm text-gray-600"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {testimonial.occasion}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
