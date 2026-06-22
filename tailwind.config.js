module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
 theme: {
   extend: {
  animation: {
    gradient: "gradientMove 3s linear infinite",
    "pulse-glow": "pulseGlow 2s ease-in-out infinite",
    marquee: "marquee 25s linear infinite",
  },

  keyframes: {
    gradientMove: {
      "0%, 100%": { backgroundPosition: "0% 50%" },
      "50%": { backgroundPosition: "100% 50%" },
    },

    pulseGlow: {
      "0%, 50%": {
        boxShadow:
          "0 0 10px #ff7cb7ff, 0 0 20px #EC3186, 0 0 40px #ff7cb7ff",
      },
      "50%": {
        boxShadow:
          "0 0 20px #EC3186, 0 0 40px #ff7cb7ff, 0 0 40px #EC3186",
      },
    },

    marquee: {
      "0%": {
        transform: "translateX(0)",
      },
      "100%": {
        transform: "translateX(-50%)",
      },
    },
  },
},
  },
plugins: [
  function ({ addUtilities }) {
    addUtilities({
      ".text-shadow": {
        textShadow:
          "0 0 10px rgba(255, 124, 183, 0.8), 0 0 20px rgba(236, 49, 134, 0.6)",
      },

      /* 🔥 SCROLLBAR HIDE */
      ".scrollbar-hide": {
        "-ms-overflow-style": "none",
        "scrollbar-width": "none",
      },
      ".scrollbar-hide::-webkit-scrollbar": {
        display: "none",
      },

      /* 🔥 THIN SCROLLBAR */
      ".scrollbar-thin": {
        "scrollbar-width": "thin",
      },

      /* 🔥 CUSTOM SCROLLBAR */
      ".scrollbar-custom::-webkit-scrollbar": {
        width: "6px",
      },
      ".scrollbar-custom::-webkit-scrollbar-track": {
        background: "#f3f4f6",
      },
      ".scrollbar-custom::-webkit-scrollbar-thumb": {
        backgroundColor: "#EC3186",
        borderRadius: "10px",
      },
    });
  },
],
}