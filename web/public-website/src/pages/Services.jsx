import { useEffect, useState } from "react";
import { Header, Footer, Button, Input, api } from "@shared/index";

export default function Services() {
  const [servicesData, setServicesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get("/public/pages?page=services");
        setServicesData(response.data);
      } catch (err) {
        setError(err.message || "Unable to load services.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await api.post("/public/enquiries", formData);
      setMessage(response.message || "Enquiry submitted successfully.");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      setMessage(err.message || "Unable to submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-6 py-16">
          <p className="text-sm text-zinc-500">Loading services...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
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
        <section className="border-b border-zinc-200 bg-zinc-50 px-6 py-12 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
              {servicesData.title}
            </h1>
            {servicesData.banner?.description && (
              <p className="mt-2 max-w-2xl text-base text-zinc-600">
                {servicesData.banner.description}
              </p>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12 sm:py-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.sections?.map((service) => (
              <article
                key={service.slug}
                className="rounded-lg border border-zinc-200 bg-white p-6"
              >
                <h2 className="text-lg font-semibold text-zinc-900">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-zinc-50 px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-lg rounded-lg border border-zinc-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-zinc-900">
              Get in Touch
            </h2>

            <form onSubmit={handleSubmit} className="mt-6">
              <Input
                label="Full Name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
              />

              <Input
                label="Email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
              />

              <Input
                label="Phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
              />

              <Input
                label="Message"
                name="message"
                type="textarea"
                value={formData.message}
                onChange={handleChange}
              />

              <Button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </Button>

              {message && (
                <p className="mt-4 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800">
                  {message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
