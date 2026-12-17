
const homeData = {
  slug: "home",
  title: "Power Your Future with Clean Energy",
  banner: {
    heading: "Smarter Energy Solutions for a Better Tomorrow",
    description:
      "Discover sustainable energy solutions for your home and business.",
    image: "/images/home-banner.jpg",
    buttonText: "Explore Our Services",
    buttonLink: "/services",
  },
  sections: [
    {
      title: "Welcome to Energy Solutions",
      description:
        "We provide modern energy solutions designed to improve efficiency and support a sustainable future.",
    },
    {
      title: "Why Choose Us?",
      description:
        "Explore reliable and energy-efficient solutions for your everyday needs.",
    },
  ],
  offers: [],
  enquiryForm: {
    title: "Get in Touch",
    fields: [
      {
        name: "name",
        label: "Full Name",
        type: "text",
        required: true,
      },
      {
        name: "email",
        label: "Email Address",
        type: "email",
        required: true,
      },
      {
        name: "phone",
        label: "Phone Number",
        type: "tel",
        required: true,
      },
      {
        name: "message",
        label: "Your Message",
        type: "textarea",
        required: false,
      },
    ],
  },
};

export default homeData;
