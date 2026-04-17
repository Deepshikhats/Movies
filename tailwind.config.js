/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#171717",
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
