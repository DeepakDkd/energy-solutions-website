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
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-6 py-16">
          <p className="text-sm text-zinc-500">Loading homepage...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!homeData) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-6 py-16">
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Banner */}
        <section className="bg-green-900 px-6 py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {homeData.banner.heading}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-100 sm:text-lg">
              {homeData.banner.description}
            </p>

            <div className="mt-8">
              <Button
                variant="light"
                onClick={() => {
                  window.location.href = homeData.banner.buttonLink;
                }}
              >
                {homeData.banner.buttonText}
              </Button>
            </div>
          </div>
        </section>

        {/* Content sections */}
        <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <div className="grid gap-6 md:grid-cols-2">
            {homeData.sections.map((section, index) => (
              <div
                key={index}
                className="rounded-lg border border-zinc-200 bg-white p-6"
              >
                <h2 className="text-lg font-semibold text-zinc-900">
                  {section.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {section.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Enquiry Form */}
        <section className="border-t border-zinc-200 bg-zinc-50 px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-lg rounded-lg border border-zinc-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-zinc-900">
              {homeData.enquiryForm.title}
            </h2>

            <form onSubmit={handleSubmit} className="mt-6">
              {homeData.enquiryForm.fields.map((field) => (
                <Input
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  placeholder={`Enter ${field.label}`}
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                />
              ))}

              {success && (
                <p className="mb-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
                  {success}
                </p>
              )}

              {error && (
                <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </Button>
            </form>
          </div>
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
            <div key={index} className="mb-3 last:mb-0">
              <h3 className="font-semibold text-zinc-900">{offer.title}</h3>
              <p className="mt-1 text-zinc-600">{offer.description}</p>
            </div>
          ))}
        </Dialog>
      )}

      {showInstallBanner && (
        <div className="fixed bottom-4 left-4 right-4 z-40 rounded-lg border border-zinc-200 bg-white p-4 text-zinc-900 shadow-lg sm:left-auto sm:w-full sm:max-w-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900">
                Install Our App
              </h3>
              <p className="mt-0.5 text-xs text-zinc-600">
                Get easy access to our energy solutions.
              </p>
            </div>

            <button
              onClick={() => setShowInstallBanner(false)}
              className="cursor-pointer rounded p-1 text-lg leading-none text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
              aria-label="Close install banner"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
