
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pinkgym: {
          cream: "#FFF5F2",
          blush: "#F5D6E2",
          pink: "#E85D8F",
          berry: "#913B62",
          dark: "#563747",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["Barlow Condensed", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      boxShadow: {
        pink: "0 15px 45px rgba(232, 93, 143, 0.18)",
      },
    },
  },
  plugins: [],
}
