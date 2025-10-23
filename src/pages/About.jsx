import React from "react";

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-orange-50 to-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            About <span className="text-orange-600">Priti’s GharKaKhana</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We’re a home-based tiffin service that brings you the comfort of
            home-cooked meals — fresh, hygienic, and filled with love. Our goal
            is to serve delicious food that makes you feel at home, even when
            you’re away from it.
          </p>
        </div>
      </section>

      {/* Image + Content Section */}
      <section className="container mx-auto px-4 py-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <img
            src="/kitchen.jpg"
            alt="Homely kitchen"
            className="rounded-2xl shadow-md object-cover w-full h-80"
          />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Story ❤️
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            <strong>Priti’s GharKaKhana</strong> started with a simple vision —
            to deliver wholesome meals prepared with care, cleanliness, and
            authentic homemade taste. What began as a small kitchen setup has
            grown into a trusted name among students, working professionals, and
            families who crave nutritious, homemade food.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Each meal is freshly prepared daily in our hygienic home kitchen,
            with <strong>separate cooks for veg and non-veg</strong> meals to
            maintain both purity and authenticity of flavor.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-orange-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            Why Choose Us?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white shadow-sm p-6 rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold text-orange-600 mb-2">
                👩‍🍳 Homely Cooking
              </h3>
              <p className="text-gray-600 text-sm">
                Every tiffin is prepared with the same care and love as a
                home-cooked meal — clean, tasty, and fulfilling.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6 rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold text-orange-600 mb-2">
                🥗 Fresh & Hygienic
              </h3>
              <p className="text-gray-600 text-sm">
                We ensure proper hygiene and use only fresh, locally sourced
                ingredients in every dish.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6 rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold text-orange-600 mb-2">
                🍛 Veg & Non-Veg Options
              </h3>
              <p className="text-gray-600 text-sm">
                Separate preparation for veg and non-veg meals by different
                cooks to maintain taste and purity.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6 rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold text-orange-600 mb-2">
                ⏰ On-Time Delivery
              </h3>
              <p className="text-gray-600 text-sm">
                We deliver your meals on time — every time — because we know
                hunger waits for no one!
              </p>
            </div>

            <div className="bg-white shadow-sm p-6 rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold text-orange-600 mb-2">
                🧾 Customizable Plans
              </h3>
              <p className="text-gray-600 text-sm">
                Choose from daily or monthly plans, with spice-level and diet
                preferences just the way you like.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6 rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold text-orange-600 mb-2">
                💬 Easy Ordering
              </h3>
              <p className="text-gray-600 text-sm">
                Just a WhatsApp message away — no complicated app, no forms,
                just simple and quick.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-white">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Experience the taste of home — every single day 🍱
        </h2>
        <a
          href={import.meta.env.VITE_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
        >
          Order on WhatsApp
        </a>
      </section>
    </div>
  );
}
