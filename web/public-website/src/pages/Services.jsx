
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

  if (loading) return <p>Loading services...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-10 text-center">
          <h1 className="text-3xl font-bold">
            {servicesData.title}
          </h1>
          <p className="mt-3">
            {servicesData.banner?.description}
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          {servicesData.sections?.map((service) => (
            <article
              key={service.slug}
              className="rounded-lg border p-5"
            >
              <h2 className="text-xl font-semibold">
                {service.title}
              </h2>
              <p className="mt-2">{service.description}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto mt-12 max-w-xl">
          <h2 className="mb-5 text-2xl font-bold">
            Get in Touch
          </h2>

          <form onSubmit={handleSubmit}>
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

            <Button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Enquiry"}
            </Button>

            {message && <p className="mt-3">{message}</p>}
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
