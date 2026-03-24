export const themes = [
  {
    id: "theme_modern_blue",
    name: "Modern Blue",
    storeId: "store_001",
    colors: {
      primary: "#646cff",
      secondary: "#535bf2",
      background: "#ffffff",
      text: "#213547",
      buttonText: "#ffffff",
      cardBackground: "#f9f9f9",
      linkHover: "#747bff",
    },
    breakpoints: {
      mobile: "480px",
      tablet: "768px",
      desktop: "1200px",
    },
    fonts: {
      body: "system-ui, Avenir, Helvetica, Arial, sans-serif",
      heading: "Georgia, serif",
      monospace: "Courier New, monospace",
    },
    buttons: {
      primary: {
        backgroundColor: "#646cff",
        textColor: "#ffffff",
        borderRadius: "8px",
        hoverBackground: "#535bf2",
      },
      secondary: {
        backgroundColor: "#ffffff",
        textColor: "#646cff",
        borderRadius: "8px",
        hoverBackground: "#f0f0ff",
      },
    },
    cards: {
      default: {
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
        shadow: "0 4px 6px rgba(0,0,0,0.1)",
      },
      highlighted: {
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        shadow: "0 6px 10px rgba(0,0,0,0.15)",
      },
    },
    typography: {
      h1: { fontSize: "3.2em", fontWeight: "700", lineHeight: "1.1" },
      h2: { fontSize: "2.5em", fontWeight: "600", lineHeight: "1.2" },
      h3: { fontSize: "1.8em", fontWeight: "500", lineHeight: "1.3" },
      p: { fontSize: "1em", fontWeight: "400", lineHeight: "1.5" },
    },
    layout: {
      maxWidth: "1200px",
      padding: "1rem",
      mobilePadding: "0.5rem",
      tabletPadding: "0.75rem",
      gap: "1rem",
      productGrid: { columns: 4, rowGap: "2rem", columnGap: "1rem" },
    },
    sections: {
      hero: {
        show: true,
        height: "400px",
        backgroundImage: "/images/hero.jpg",
      },
      newsletter: { show: true, backgroundColor: "#f5f5f5" },
      footer: { show: true, columns: 4 },
    },
    settings: {
      borderRadius: "8px",
      shadow: true,
      roundedImages: true,
    },
  },

  {
    id: "theme_dark_modern",
    name: "Dark Modern",
    storeId: "store_002",
    colors: {
      primary: "#ff7a59",
      secondary: "#ff5a36",
      background: "#1a1a1a",
      text: "#f0f0f0",
      buttonText: "#ffffff",
      cardBackground: "#2a2a2a",
      linkHover: "#ff8a70",
    },
    breakpoints: {
      mobile: "480px",
      tablet: "768px",
      desktop: "1200px",
    },
    fonts: {
      body: "Helvetica, Arial, sans-serif",
      heading: "Verdana, sans-serif",
      monospace: "Courier New, monospace",
    },
    buttons: {
      primary: {
        backgroundColor: "#ff7a59",
        textColor: "#ffffff",
        borderRadius: "8px",
        hoverBackground: "#ff5a36",
      },
      secondary: {
        backgroundColor: "#2a2a2a",
        textColor: "#ff7a59",
        borderRadius: "8px",
        hoverBackground: "#3a3a3a",
      },
    },
    cards: {
      default: {
        backgroundColor: "#2a2a2a",
        borderRadius: "8px",
        shadow: "0 4px 6px rgba(0,0,0,0.3)",
      },
      highlighted: {
        backgroundColor: "#3a3a3a",
        borderRadius: "12px",
        shadow: "0 6px 10px rgba(0,0,0,0.4)",
      },
    },
    typography: {
      h1: { fontSize: "3em", fontWeight: "700", lineHeight: "1.1" },
      h2: { fontSize: "2.2em", fontWeight: "600", lineHeight: "1.2" },
      h3: { fontSize: "1.6em", fontWeight: "500", lineHeight: "1.3" },
      p: { fontSize: "1em", fontWeight: "400", lineHeight: "1.5" },
    },
    layout: {
      maxWidth: "1200px",
      padding: "1rem",
      mobilePadding: "0.5rem",
      tabletPadding: "0.75rem",
      gap: "1rem",
      productGrid: { columns: 3, rowGap: "2rem", columnGap: "1rem" },
    },
    sections: {
      hero: {
        show: true,
        height: "450px",
        backgroundImage: "/images/dark-hero.jpg",
      },
      newsletter: { show: true, backgroundColor: "#333333" },
      footer: { show: true, columns: 3 },
    },
    settings: {
      borderRadius: "10px",
      shadow: true,
      roundedImages: true,
    },
  },
];
