
import { useEffect, useState } from "react";

import {
  Header,
  Footer,
  Button,
  Input,
  Dialog,
  api,
} from "@shared/index";

export default function Home() {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [showOffer, setShowOffer] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  useEffect(() => {
    if (!homeData?.offers?.length) return;

    const timer = setTimeout(() => {
      setShowOffer(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, [homeData]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowInstallBanner(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  // Fetch homepage data
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const response = await api.get("/public/pages?page=home");
        setHomeData(response.data);
      } catch (err) {
        setError(err.message || "Unable to load homepage");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setSuccess("");
      setError("");

      await api.post("/public/enquiries", formData);

      setSuccess("Enquiry submitted successfully!");
      setFormData({});
    } catch (err) {
      setError(err.message || "Unable to submit enquiry");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="p-8">Loading homepage...</p>;
  }

  if (!homeData) {
    return <p className="p-8 text-red-600">{error}</p>;
  }

  return (
    <>
      <Header />

      <main>
        {/* Banner */}
        <section className="bg-green-800 px-6 py-20 text-white">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-4 text-4xl font-bold">
              {homeData.banner.heading}
            </h1>

            <p className="mb-6 max-w-2xl">
              {homeData.banner.description}
            </p>

            <Button onClick={() => {
              window.location.href = homeData.banner.buttonLink;
            }}>
              {homeData.banner.buttonText}
            </Button>
          </div>
        </section>

        {/* Content sections */}
        <section className="mx-auto max-w-7xl space-y-8 px-6 py-12">
          {homeData.sections.map((section, index) => (
            <div key={index}>
              <h2 className="mb-3 text-2xl font-semibold">
                {section.title}
              </h2>

              <p className="text-gray-600">
                {section.description}
              </p>
            </div>
          ))}
        </section>

        {/* Enquiry Form */}
        <section className="bg-gray-50 px-6 py-12">
          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-xl space-y-5"
          >
            <h2 className="text-2xl font-bold">
              {homeData.enquiryForm.title}
            </h2>

            {homeData.enquiryForm.fields.map((field) => (
              <Input
                key={field.name}
                label={field.label}
                name={field.name}
                type={field.type === "textarea" ? "text" : field.type}
                required={field.required}
                placeholder={`Enter ${field.label}`}
                value={formData[field.name] || ""}
                onChange={handleChange}
              />
            ))}

            {success && (
              <p className="text-green-700">{success}</p>
            )}

            {error && (
              <p className="text-red-600">{error}</p>
            )}

            <Button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Enquiry"}
            </Button>
          </form>
        </section>
      </main>

      <Footer />
      {showOffer && (
        <Dialog
          open={showOffer}
          title="Special Offer"
          onClose={() => setShowOffer(false)}
        >
          {homeData.offers.map((offer, index) => (
            <div key={index} className="mb-3">
              <h3 className="font-semibold">{offer.title}</h3>
              <p>{offer.description}</p>
            </div>
          ))}
        </Dialog>
      )}
      {showInstallBanner && (
  <div className="fixed bottom-4 left-4 right-4 z-40 rounded-lg bg-green-800 p-4 text-white shadow-lg">
    <div className="flex items-center justify-between gap-3">
      <div>
        <h3 className="font-semibold">Install Our App</h3>
        <p className="text-sm">
          Get easy access to our energy solutions.
        </p>
      </div>

      <button
        onClick={() => setShowInstallBanner(false)}
        className="text-xl"
        aria-label="Close install banner"
      >
        &times;
      </button>
    </div>
  </div>
)}
    </>
  );
}
