export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-4">Order & inquiries on WhatsApp:</p>
      <a
        href={import.meta.env.VITE_WHATSAPP_URL}
        className="inline-block mt-3 bg-green-600 text-white px-5 py-2 rounded"
      >
        Chat on WhatsApp
      </a>

      <section className="mt-6">
        <h3 className="font-semibold">Location</h3>
        <iframe
          className="w-full mt-2 h-60"
          src="https://www.google.com/maps/embed?pb=..."
          title="map"
        ></iframe>
      </section>
    </div>
  );
}
