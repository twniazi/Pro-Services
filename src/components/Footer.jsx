import { Circle, Mail, Phone, MapPin, Heart } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import React from "react";

const Footer = () => {
  const socialLnks = [
    { icon: FaFacebook, href: "#", color: "hover:bg-pink-600" },
    { icon: FaTwitter, href: "#", color: "hover:bg-blue-500" },
    { icon: FaInstagram, href: "#", color: "hover:bg-pink-500" },
    { icon: FaLinkedin, href: "#", color: "hover:bg-blue-600" },
  ];

  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Company", href: "#" },
    { label: "Services", href: "#" },
    { label: "Contact", href: "#" },
  ];

  const services = [
    { label: "UI/UX Design", href: "#" },
    { label: "Web Development", href: "#" },
    { label: "Photography", href: "#" },
    { label: "Branding", href: "#" },
    { label: "Digital Marketing", href: "#" },
  ];

  const contactInfo = [
    { icon: Phone, text: "+1 (123) 456-7890", color: "text-pink-500" },
    { icon: Mail, text: "tsdeveloper1783@gmail.com", color: "text-yellow-500" },
    {
      icon: MapPin,
      text: "123 hello It's me Full-stack developer",
      color: "text-green-500",
      multiline: true,
    },
  ];

  const decorativeDots = [
    { color: "text-pink-500" },
    { color: "text-yellow-500" },
    { color: "text-green-500" },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 px-4 sm:py-16 md:py-20 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">

          {/* BRAND */}
          <div className="space-y-6">
            <div className="flex items-center text-2xl font-bold">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border-4 border-pink-600 text-pink-600 mr-2">
                P
              </div>
              <span>
                ro <span className="text-yellow-500">Service</span>
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <div className="flex gap-4">
              {socialLnks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center transition-colors ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-pink-600 pb-2 border-b-2 inline-block">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="text-gray-300 hover:text-pink-500 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-yellow-600 pb-2 border-b-2 inline-block">
              Our Services
            </h3>

            <ul className="space-y-3">
              {services.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="text-gray-300 hover:text-pink-500 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-green-600 pb-2 inline-block">
              Contact Info
            </h3>

            <div className="space-y-4">
              {contactInfo.map((contact, idx) => {
                const IconComp = contact.icon;

                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 ${contact.multiline ? "items-start" : ""}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                      <IconComp className={`w-5 h-5 ${contact.color}`} />
                    </div>
                    <p className="text-green-300">{contact.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* DOTS */}
        <div className="flex justify-center gap-3 mb-8">
          {decorativeDots.map((dot, idx) => (
            <Circle key={idx} className={`${dot.color} w-4 h-4`} />
          ))}
        </div>

        {/* FOOTER BOTTOM */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-1">
            @2024 ProService. All rights reserved.
            <Heart className="w-4 h-4 text-pink-500 fill-current" />
          </p>
        </div>

      </div>

      {/* DECOR */}
      <div className="absolute border-2 border-pink-500 bottom-20 left-10 w-16 h-16 rounded-full opacity-20"></div>
      <div className="absolute border-2 border-yellow-500 top-20 right-10 w-20 h-20 rounded-full opacity-20"></div>
    </footer>
  );
};

export default Footer;