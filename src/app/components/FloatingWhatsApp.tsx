"use client";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "919876543210"; // Replace with actual number
const MESSAGE = encodeURIComponent(
  "Hi PROPSMART REALTY! I'm interested in your Real Estate Sales Mandate services. Please get in touch."
);

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float pulse-gold"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.93 }}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="white"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.82.736 5.465 2.022 7.763L0 32l8.479-2.003A15.933 15.933 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm7.897 22.612c-.333.934-1.93 1.784-2.654 1.898-.678.107-1.536.152-2.48-.156-.573-.189-1.307-.44-2.248-.86-3.957-1.71-6.54-5.69-6.736-5.956-.196-.266-1.6-2.128-1.6-4.058s1.013-2.888 1.373-3.282c.36-.394.784-.493 1.046-.493l.751.014c.241.012.564-.091.882.672.333.8 1.133 2.73 1.232 2.929.1.199.167.431.033.693-.133.261-.2.422-.397.65-.196.228-.412.51-.588.684-.197.196-.401.408-.173.8.229.393 1.015 1.674 2.18 2.712 1.498 1.333 2.761 1.746 3.154 1.944.393.199.621.166.85-.1.229-.265.98-1.144 1.242-1.537.261-.393.522-.328.882-.197.36.131 2.284 1.077 2.677 1.273.393.197.654.296.751.46.1.165.1.958-.233 1.893z" />
      </svg>
    </motion.a>
  );
}
