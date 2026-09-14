tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: "#0F766E",
          dark: "#0B5951",
          light: "#3D9089"
        },
        gold: {
          DEFAULT: "#C8A95A",
          light: "#E4D2A0",
          dark: "#A8863E"
        },
        cream: "#F8F6F1",
        ink: "#1C1C1C",
        clay: "#B85C38"
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
        serif: ["Cormorant Garamond", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"]
      },
      letterSpacing: {
        widest2: "0.28em"
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(28,28,28,0.25)",
        card: "0 12px 40px -12px rgba(15,118,110,0.25)",
        stamp: "0 2px 0 rgba(200,169,90,0.4) inset"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  }
};
