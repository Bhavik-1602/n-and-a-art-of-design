import { useState } from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    outfitChoice: "",
    requirements: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock form submission - in a real app, this would send to a backend
    toast.success("Thank you! We'll contact you soon.", {
      description: "Your inquiry has been received successfully."
    });
    
    // Reset form
    setFormData({
      name: "",
      contact: "",
      email: "",
      outfitChoice: "",
      requirements: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-[#FFE4CC] to-[#B0E0E6] flex items-center justify-center">
        <div className="text-center z-10">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gray-800"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Contact Us
          </h1>
          <p 
            className="text-lg md:text-xl text-gray-700"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Let's Create Something Beautiful Together
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 
              className="text-3xl mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Get In Touch
            </h2>
            <p 
              className="text-gray-700 mb-8"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              We'd love to hear from you! Whether you have a question about our collection, 
              pricing, or want to discuss a custom order, our team is ready to answer all your questions.
            </p>

            <div className="space-y-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#E6E6FA] rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#D8BFD8]" />
                </div>
                <div>
                  <h3 className="text-lg mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>Phone</h3>
                  <p className="text-gray-700">+91 8141477327</p>
                  <p className="text-sm text-gray-600">Mon-Sat: 10 AM - 7 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#FFE4CC] rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#D8BFD8]" />
                </div>
                <div>
                  <h3 className="text-lg mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>Email</h3>
                  <p className="text-gray-700">valanisha886@gmail.com</p>
                  {/* <p className="text-gray-700">valanisha886@gmail.com</p> */}
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#B0E0E6] rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#D8BFD8]" />
                </div>
                <div>
                  <h3 className="text-lg mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>Location</h3>
                  <p className="text-gray-700">University Road Rajkot</p>
                  <p className="text-gray-700">City:Rajkot, 360005</p>
                  <p className="text-gray-700">India</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#E6E6FA] rounded-full flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-[#D8BFD8]" />
                </div>
                <div>
                  <h3 className="text-lg mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>Follow Us</h3>
                  <div className="flex space-x-4">
                    <a 
                      href="#" 
                      className="text-[#D8BFD8] hover:text-[#C8AFD8] transition-colors flex items-center"
                    >
                      <Instagram size={20} className="mr-1" />
                      Instagram
                    </a>
                    <a 
                      href="#" 
                      className="text-[#D8BFD8] hover:text-[#C8AFD8] transition-colors flex items-center"
                    >
                      <Facebook size={20} className="mr-1" />
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
            <h2 
              className="text-2xl mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Send Us a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className="block mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <div>
                <label 
                  htmlFor="contact" 
                  className="block mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Contact Number *
                </label>
                <Input
                  id="contact"
                  name="contact"
                  type="tel"
                  required
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  className="w-full"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <div>
                <label 
                  htmlFor="outfitChoice" 
                  className="block mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Outfit Choice
                </label>
                <Input
                  id="outfitChoice"
                  name="outfitChoice"
                  type="text"
                  value={formData.outfitChoice}
                  onChange={handleChange}
                  placeholder="e.g., Pastel Lehenga, Custom Design"
                  className="w-full"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <div>
                <label 
                  htmlFor="requirements" 
                  className="block mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Custom Requirements
                </label>
                <Textarea
                  id="requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements, preferred colors, occasion, etc."
                  className="w-full min-h-32"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-[#D8BFD8] hover:bg-[#C8AFD8] text-white flex items-center justify-center"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                <Send className="mr-2" size={20} />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Size Guide CTA */}
      <section className="bg-gradient-to-r from-[#E6E6FA] via-[#FFE4CC] to-[#B0E0E6] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Need Help with Measurements?
              </h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Contact us for a detailed size guide
              </p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Quick Response Time
              </h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                We typically respond within 24 hours
              </p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Consultation Available
              </h3>
              <p className="text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Schedule a call to discuss your design
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-[#D8BFD8] to-[#B0E0E6] rounded-lg p-8 md:p-12 text-center text-white">
          <h2 
            className="text-3xl md:text-4xl mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Prefer to Chat on WhatsApp?
          </h2>
          <p 
            className="text-lg mb-6"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Click the WhatsApp button at the bottom right of your screen for instant messaging!
          </p>
        </div>
      </section>
    </div>
  );
}
