import { Circle, Mail, MapPin, Phone, Send } from "lucide-react";
import contactImg from "../assets/contact.png";

const Contact = () => {
  const contactInfo = [
    {
      id: 1,
      icon: Mail,
      iconBg: "bg-pink-100",
      iconColor: "text-pink-500",
      title: "Email",
      content: "tsdeveloper1783@gmail.com",
      asoDelay: "200",
    },
    {
      id: 2,
      icon: Phone,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-500",
      title: "Phone",
      content: "+92 341 3511 531",
      asoDelay: "250",
    },
    {
      id: 3,
      icon: MapPin,
      iconBg: "bg-green-100",
      iconColor: "text-green-500",
      title: "Address",
      content: "123 Main Street, City, Country",
      asoDelay: "300",
    },
  ];

  const formFields = [
    {
      id: "name",
      type: "text",
      label: "Full Name",
      placeholder: "Enter your full name",
      delay: 150,
    },
    {
      id: "email",
      type: "email",
      label: "Email Address",
      placeholder: "Enter your email address",
      delay: 200,
    },
    {
      id: "message",
      type: "textarea",
      label: "Your Message",
      placeholder: "Enter your message",
      rows: 5,
      delay: 250,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4 sm:py-16 md:py-20 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-10" data-aos="fade-down">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-gray-900">
            Get In <span className="font-bold text-black">Touch <span className="text-green-500">.</span></span>
          </h2>

          <div className="flex justify-center gap-3 mt-4">
            <Circle className="text-pink-500 w-5 h-5" />
            <Circle className="text-yellow-500 w-5 h-5" />
            <Circle className="text-green-500 w-5 h-5" />
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 items-center">

          {/* FORM */}
          <div
            className="flex-1 bg-white rounded-2xl md:rounded-3xl shadow-lg p-6 sm:p-8 border border-gray-100"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <form className="space-y-6">

              {formFields.map((field) => (
                <div
                  key={field.id}
                  data-aos="fade-up"
                  data-aos-delay={field.delay}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      id={field.id}
                      rows={field.rows}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                      placeholder={field.placeholder}
                    />
                  ) : (
                    <input
                      id={field.id}
                      type={field.type}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
              ))}

              <button
                type="button"
                className="w-full bg-pink-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-pink-600 flex items-center justify-center gap-2"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                Send Message <Send className="w-5 h-5" />
              </button>

            </form>
          </div>

          {/* IMAGE + INFO */}
          <div className="flex-1 flex flex-col items-center lg:items-start">

            <div
              className="w-full max-w-md h-64 sm:h-72 md:h-80 overflow-hidden shadow-lg rounded-xl mb-8"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <img
                src={contactImg}
                alt="Contact Us"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="space-y-4 w-full max-w-md">

              {contactInfo.map((item) => {
                const IconComp = item.icon;

                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md"
                    data-aos="fade-left"
                    data-aos-delay={item.asoDelay}
                  >
                    <div className={`w-12 h-12 ${item.iconBg} rounded-lg flex items-center justify-center`}>
                      <IconComp className={`w-6 h-6 ${item.iconColor}`} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">{item.title}</h3>
                      <p className="text-gray-600">{item.content}</p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>

      {/* DECOR */}
      <div className="hidden md:block absolute border-2 border-pink-500 bottom-20 left-10 w-16 h-16 rounded-full opacity-50"></div>
      <div className="hidden md:block absolute border-2 border-purple-500 top-40 right-10 w-24 h-24 rounded-full opacity-50"></div>

    </section>
  );
};

export default Contact;