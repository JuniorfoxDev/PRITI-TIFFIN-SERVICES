import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-6 sm:px-10 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-text-light/70 dark:text-text-dark/70">
          © {new Date().getFullYear()} Priti’s GharKaKhana. All Rights Reserved.
        </p>
        <div className="flex gap-4">
          {["facebook", "twitter", "instagram"].map((icon) => (
            <a
              key={icon}
              href="#"
              className="text-text-light/70 dark:text-text-dark/70 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">{icon}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
