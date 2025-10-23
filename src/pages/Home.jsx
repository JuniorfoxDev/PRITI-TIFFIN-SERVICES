  // src/pages/Home.jsx
  import React, { useEffect, useRef, useState } from "react";
  import axios from "axios";
  import { motion, useScroll, useTransform } from "framer-motion";
  import {
    Sun,
    Moon,
    MessageCircle,
    Check,
    Shield,
    MapPin,
    CircleHelp,
    PlusCircle,
    Minus,
    Star,
    Trash2,
  } from "lucide-react";
  import Navbar from "../components/Navbar";
  import Footer from "../components/Footer";

  /* ------------------ helper & variants ------------------ */
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
    }),
  };

  const currency = (n) =>
    typeof n === "number" ? `₹${n.toLocaleString("en-IN")}` : n || "—";

  function prettyAddonKey(key) {
    return key
      .replace(/^extra/, "")
      .replace(/([A-Z])/g, " $1")
      .trim();
  }

  /* ------------------ main component ------------------ */
  export default function Home() {
    // dark mode
    const [dark, setDark] = useState(false);
    useEffect(() => {
      document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    // scroll + hero parallax
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll();
    // subtle scale for hero
    const scaleHero = useTransform(scrollYProgress, [0, 0.45], [1, 1.04]);
    // translate hero image for parallax effect
    const yHero = useTransform(scrollYProgress, [0, 0.6], [0, -40]);

    // backend (GBP) dynamic data (optional)
    const API = import.meta.env.VITE_API_URL || "";
    const [areas, setAreas] = useState([]);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
      async function load() {
        if (!API) return;
        try {
          const [a, r] = await Promise.all([
            axios.get(`${API}/api/google/areas`).catch(() => ({ data: [] })),
            axios.get(`${API}/api/google/reviews`).catch(() => ({ data: [] })),
          ]);
          setAreas(Array.isArray(a.data) ? a.data : []);
          setReviews(Array.isArray(r.data) ? r.data : []);
        } catch (e) {
          console.error("GBP load error", e);
        }
      }
      load();
    }, [API]);

    /* ------------------ plans & addons (Zomato-like cards) ------------------ */
    const plans = [
      {
        id: "full-veg-2",
        title: "Full Veg Tiffin",
        subtitle: "2-time (Lunch + Dinner)",
        pricePerMonth: 3200,
        pricePerDay: Math.round(3000 / 15),
        details: ["5 Chapati", "Rice", "Daal", "Vegetable"],
        badge: "Popular",
        type: "Veg",
      },
      {
        id: "full-nv-2",
        title: "Full Non-Veg Tiffin",
        subtitle: "2-time (Lunch + Dinner)",
        pricePerMonth: 3500,
        pricePerDay: Math.round(3500 / 15),
        details: ["5 Chapati", "Rice", "Daal", "Non-Veg Curry"],
        badge: "Chef's Choice",
        type: "Non-Veg",
      },
      {
        id: "half-veg-2",
        title: "Half Veg Tiffin",
        subtitle: "2-time (Lunch + Dinner)",
        pricePerMonth: 2600,
        pricePerDay: Math.round(2500 / 15),
        details: ["4 Chapati", "Rice", "Daal", "Vegetable"],
        badge: "",
        type: "Veg",
      },
    ];

    // addon definitions with prices (like Swiggy: show price)
    const addonCatalog = {
      extraChapati: { label: "Extra Chapati", price: 8 },
      extraRice: { label: "Extra Rice", price: 10 },
      extraDaal: { label: "Extra Daal", price: 12 },
      raita: { label: "Raita", price: 15 },
      salad: { label: "Salad", price: 20 },
    };

    // selection state
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [billingFrequency, setBillingFrequency] = useState("monthly"); // 'monthly' or 'daily'
    const [addonState, setAddonState] = useState(
      Object.fromEntries(Object.keys(addonCatalog).map((k) => [k, 0])) // quantity counts
    );
    const [qty, setQty] = useState(1); // how many tiffins / people

    // UI modals
    const [showSummary, setShowSummary] = useState(false);

    // calculate totals
    const planPrice = selectedPlan
      ? billingFrequency === "daily"
        ? selectedPlan.pricePerDay
        : selectedPlan.pricePerMonth
      : 0;

    const addonsTotal = Object.entries(addonState).reduce(
      (acc, [k, count]) => acc + (addonCatalog[k]?.price || 0) * count,
      0
    );

    // quantity considered for plan price (if monthly, multiply by qty; if daily, multiply by qty)
    const subtotal = (planPrice || 0) * qty + addonsTotal;
    const taxRate = 0.05; // example 5%
    const tax = Math.round(subtotal * taxRate);
    const total = subtotal + tax;

    // whatsapp info
    const whatsappNumber =
      import.meta.env.VITE_WHATSAPP_NUMBER || "9175549238";
    const whatsappBase =
      import.meta.env.VITE_WHATSAPP_URL || `https://wa.me/${whatsappNumber}`;

    // Build whatsapp message string (with breakdown)
    const buildWhatsAppMessage = () => {
      if (!selectedPlan) return "";
      const planLine = `${selectedPlan.title} — ${selectedPlan.subtitle}`;
      const planPriceLine =
        billingFrequency === "daily"
          ? `Price (per day): ${currency(selectedPlan.pricePerDay)}`
          : `Price (per month): ${currency(selectedPlan.pricePerMonth)}`;

      const addonLines = Object.entries(addonState)
        .filter(([k, v]) => v > 0)
        .map(([k, v]) => `${addonCatalog[k].label} x${v} — ${currency(addonCatalog[k].price * v)}`);

      const body = [
        "Hello 👋, I'd like to place an order:",
        "",
        `*Plan:* ${planLine}`,
        `*Billing:* ${billingFrequency}`,
        `*Quantity:* ${qty}`,
        planPriceLine,
        "",
        addonLines.length ? "*Add-ons:*" : "*Add-ons:* None",
        ...addonLines,
        "",
        `Subtotal: ${currency(subtotal)}`,
        `Tax (5%): ${currency(tax)}`,
        `*Total: ${currency(total)}*`,
        "",
        "Please confirm and share delivery details.",
      ];

      return encodeURIComponent(body.join("\n"));
    };

    // open whatsapp
    const openWhatsApp = () => {
      if (!selectedPlan) {
        alert("Please select a plan first.");
        return;
      }
      const url = `${whatsappBase}?text=${buildWhatsAppMessage()}`;
      window.open(url, "_blank");
    };

    /* ------------------ small helper components in-file ------------------ */

    const PlanCard = ({ p, selected }) => {
      return (
        <motion.div
          layout
          whileHover={{ translateY: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
          className={`relative p-6 rounded-2xl transition cursor-pointer ${
            selected ? "border-2 border-primary bg-primary/6" : "bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark"
          }`}
          onClick={() => setSelectedPlan(p)}
        >
          {/* badge */}
          {p.badge ? (
            <div className="absolute top-1 left-2 bg-primary text-white text-xs px-2 py-1 rounded-full">{p.badge}</div>
          ) : null}

          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">{p.title}</h3>
              <div className="text-sm text-gray-500 dark:text-gray-400">{p.subtitle}</div>

              <div className="mt-3 flex items-center gap-3">
                <div className="text-2xl font-extrabold text-primary">
                  {billingFrequency === "daily" ? currency(p.pricePerDay) : currency(p.pricePerMonth)}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">/ {billingFrequency === "daily" ? "day" : "month"}</div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className={`px-3 py-1 rounded-full text-sm ${p.type === "Veg" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {p.type}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{selected ? "Selected" : "Select"}</div>
            </div>
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-1 text-sm text-gray-600 dark:text-gray-300">
            {p.details.map((d, i) => (
              <li key={i} className="flex items-center gap-2">
                <Check size={14} className="text-primary" /> <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400">Qty</div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setQty((q) => Math.max(1, q - 1));
                }}
                className="p-1 rounded-md bg-gray-100 dark:bg-gray-800"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <div className="w-10 text-center">{qty}</div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setQty((q) => q + 1);
                }}
                className="p-1 rounded-md bg-gray-100 dark:bg-gray-800"
                aria-label="Increase quantity"
              >
                <PlusCircle size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      );
    };

    /* ------------------ render ------------------ */
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-display">
        {/* progress bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 h-1 bg-primary origin-left z-[9999]"
        />

        {/* navbar */}
        <Navbar />

        {/* dark toggle */}
        <button
          onClick={() => setDark((d) => !d)}
          className="fixed top-20 right-5 z-50 p-3 rounded-full bg-primary text-white shadow-lg hover:scale-105 transition"
          aria-label="Toggle dark"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* floating whatsapp */}
        <motion.a
          href={whatsappBase}
          target="_blank"
          rel="noreferrer"
          whileHover={{ rotate: 12, scale: 1.05 }}
          className="fixed bottom-5 right-5 z-50 bg-emerald-500 p-4 rounded-full text-white shadow-lg"
          aria-label="WhatsApp"
        >
          <MessageCircle size={20} />
        </motion.a>

        {/* HERO */}
        <section ref={heroRef} className="relative overflow-hidden">
          {/* background image as <img> to avoid flash/white-screen while scrolling */}
          <motion.img
            style={{ scale: scaleHero, y: yHero }}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCL1A_0bLpv1DQ6suNKkT68en8xvgBrzlnzMCAcr6QTRSqm8veEPmQ1xOtI1WYTUGJCh7BLDWQbz12Tj9yLPh-p7HKM0oyfv9s7UtcERfCCCW4pY02Pn0dG8JG7QSv-X8YYQv9l4S9PxsGuus2MECJbHnJiF4T5MemRwjpkhpYr7KZYJQFvfoSOuXnlGAF11orF9TMJSaHYMBEU5njtvBSonNdFwFVk9tzlTDsqEyf1A0AHn3bsC75Tfm0w2qmmita3GNPlZFaODkw"
            alt="Homely kitchen"
            className="w-full h-[78vh] object-cover object-center brightness-[0.55]"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="text-center px-4"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                Homely <span className="text-primary">Tiffin</span> Service 🍱
              </h1>
              <p className="mt-4 text-white/90 max-w-2xl mx-auto text-lg md:text-xl">
                Fresh, hygienic, home-style meals — delivered punctually, every
                day.
              </p>

              <div className="mt-8 flex justify-center gap-3">
                <button
                  onClick={() => {
                    document
                      .getElementById("plans")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="bg-white/90 text-text-light px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition"
                >
                  Explore Plans
                </button>
                <button
                  onClick={() => setShowSummary(true)}
                  className="bg-primary text-white px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition"
                >
                  Quick Order
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 px-4 bg-orange-50 dark:bg-card-dark">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center text-3xl md:text-4xl font-bold mb-10"
          >
            How it works
          </motion.h2>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Choose Plan",
                desc: "Pick a monthly or daily plan that suits you.",
              },
              {
                step: "2",
                title: "We Cook Fresh",
                desc: "Clean kitchen, quality ingredients, separate prep.",
              },
              {
                step: "3",
                title: "Delivered Hot",
                desc: "Hot & on-time delivery to your doorstep.",
              },
            ].map((it, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                custom={i}
                className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-soft text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center mb-3 font-bold">
                  {it.step}
                </div>
                <h3 className="font-semibold mb-2">{it.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {it.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Plans (Swiggy-like) */}
        <section id="plans" className="py-14 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                className="text-3xl md:text-4xl font-bold"
              >
                Plans & Pricing
              </motion.h2>

              {/* billing toggle */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex items-center gap-2 bg-card-light dark:bg-card-dark p-2 rounded-full shadow-sm"
              >
                <button
                  className={`px-3 py-1 rounded-full ${
                    billingFrequency === "monthly" ? "bg-primary text-white" : ""
                  }`}
                  onClick={() => setBillingFrequency("monthly")}
                >
                  Monthly
                </button>
                <button
                  className={`px-3 py-1 rounded-full ${
                    billingFrequency === "daily" ? "bg-primary text-white" : ""
                  }`}
                  onClick={() => setBillingFrequency("daily")}
                >
                  Daily
                </button>
              </motion.div>
            </div>

            {/* cards grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((p) => (
                <PlanCard key={p.id} p={p} selected={selectedPlan?.id === p.id} />
              ))}
            </div>

            {/* addons (with quantities & price) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 bg-card-light dark:bg-card-dark p-4 rounded-2xl shadow-soft"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-lg">Add-ons</h4>
                <div className="text-sm text-gray-500">
                  Select quantity for each
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {Object.entries(addonCatalog).map(([k, meta]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border-light dark:border-border-dark"
                  >
                    <div>
                      <div className="font-medium">{meta.label}</div>
                      <div className="text-sm text-gray-500">
                        {currency(meta.price)} each
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setAddonState((s) => ({
                            ...s,
                            [k]: Math.max(0, s[k] - 1),
                          }))
                        }
                        className="px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800"
                      >
                        <Minus size={14} />
                      </button>
                      <div className="w-8 text-center">{addonState[k]}</div>
                      <button
                        onClick={() =>
                          setAddonState((s) => ({ ...s, [k]: s[k] + 1 }))
                        }
                        className="px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800"
                      >
                        <PlusCircle size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Subtotal (plan + addons)
                </div>
                <div className="font-bold">{currency(subtotal)}</div>
              </div>

              <div className="mt-4 flex items-center gap-3 justify-center">
                <button
                  onClick={() => {
                    if (!selectedPlan) {
                      alert("Select a plan first");
                      return;
                    }
                    setShowSummary(true);
                  }}
                  className="bg-primary text-white px-6 py-2 rounded-full font-semibold shadow hover:scale-105 transition"
                >
                  Order Now
                </button>
                <button
                  onClick={() => {
                    setSelectedPlan(null);
                    setAddonState(
                      Object.fromEntries(
                        Object.keys(addonCatalog).map((k) => [k, 0])
                      )
                    );
                    setQty(1);
                  }}
                  className="text-sm text-gray-500"
                >
                  Clear
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Hygiene */}
        <section className="py-12 px-4 bg-orange-50 dark:bg-card-dark">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Sealed Packaging",
                desc: "Every meal packed for freshness",
              },
              {
                title: "Quality Ingredients",
                desc: "Top quality, locally sourced produce",
              },
              {
                title: "Separate Prep",
                desc: "Veg & Non-Veg prepared separately",
              },
            ].map((it, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-soft text-center"
              >
                <Shield size={32} className="text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">{it.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {it.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* reviews */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              className="text-2xl font-bold mb-6 text-center"
            >
              Customer Reviews
            </motion.h3>

            {reviews.length ? (
              <div className="grid md:grid-cols-3 gap-4">
                {reviews.slice(0, 6).map((r, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="bg-card-light dark:bg-card-dark p-4 rounded-2xl shadow-soft"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={
                          r.profile_photo_url ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            r.author_name
                          )}&background=ddd&color=333`
                        }
                        alt={r.author_name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold">{r.author_name}</div>
                        <div className="text-sm text-gray-500">
                          {r.relative_time_description}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm italic text-gray-700 dark:text-gray-300 mb-3">
                      “{r.text}”
                    </p>
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array((r.rating || 5) >>> 0)].map((_, j) => (
                        <Star key={j} size={14} />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-600">
                No reviews yet — be the first to order!
              </p>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 px-4 bg-primary/10 dark:bg-primary/20">
          <div className="max-w-3xl mx-auto space-y-3">
            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              className="text-2xl font-bold text-center"
            >
              FAQ
            </motion.h3>
            {[
              {
                q: "Do you deliver daily?",
                a: "Yes — we deliver everyday, including weekends.",
              },
              {
                q: "Is non-veg cooked separately?",
                a: "Yes — separate areas & utensils.",
              },
              {
                q: "How to pause?",
                a: "Message us on WhatsApp a day before to pause.",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                className="bg-card-light dark:bg-card-dark p-4 rounded-lg shadow-soft"
              >
                <div className="font-semibold mb-1">{f.q}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {f.a}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* delivery areas */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              className="text-2xl font-bold mb-4"
            >
              Delivery Areas
            </motion.h3>

            {areas.length ? (
              <div className="flex flex-wrap gap-2 justify-center">
                {areas.map((a, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    className="px-3 py-1 bg-card-light dark:bg-card-dark rounded-full border border-border-light dark:border-border-dark"
                  >
                    {a}
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">
                Akola, Tapovan & nearby suburbs (expanding)
              </p>
            )}
          </div>
        </section>

        {/* order summary modal */}
        {showSummary && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-lg bg-card-light dark:bg-card-dark rounded-xl p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold">Order Summary</h4>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Confirm before we send to WhatsApp
                  </div>
                </div>
                <button
                  onClick={() => setShowSummary(false)}
                  className="text-gray-500"
                >
                  <Trash2 />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {/* Plan */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">
                      {selectedPlan ? selectedPlan.title : "No plan selected"}
                    </div>
                    <div className="text-sm text-gray-500">
                      {selectedPlan?.subtitle}
                    </div>
                  </div>
                  <div className="font-semibold">{currency(planPrice * qty)}</div>
                </div>

                {/* Qty */}
                <div className="flex items-center justify-between text-sm">
                  <div>Quantity</div>
                  <div>{qty}</div>
                </div>

                {/* Addons list */}
                <div>
                  <div className="font-semibold mb-2">Add-ons</div>
                  {Object.entries(addonState).filter(([, v]) => v > 0).length ? (
                    <div className="space-y-2">
                      {Object.entries(addonState)
                        .filter(([, v]) => v > 0)
                        .map(([k, v]) => (
                          <div
                            key={k}
                            className="flex items-center justify-between text-sm"
                          >
                            <div>
                              {addonCatalog[k].label} x{v}
                            </div>
                            <div>{currency(addonCatalog[k].price * v)}</div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">No add-ons chosen</div>
                  )}
                </div>

                <div className="border-t border-border-light dark:border-border-dark pt-3">
                  <div className="flex items-center justify-between text-sm">
                    <div>Subtotal</div>
                    <div>{currency(subtotal)}</div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div>Tax (5%)</div>
                    <div>{currency(tax)}</div>
                  </div>
                  <div className="flex items-center justify-between font-bold text-lg mt-2">
                    <div>Total</div>
                    <div>{currency(total)}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 justify-end">
                <button
                  onClick={() => setShowSummary(false)}
                  className="px-4 py-2 rounded-md border border-border-light"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setShowSummary(false);
                    openWhatsApp();
                  }}
                  className="px-4 py-2 rounded-md bg-primary text-white"
                >
                  Send to WhatsApp
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* <Footer /> */}
      </div>
    );
  }
