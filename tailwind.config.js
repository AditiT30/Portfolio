/** @type {import('tailwindcss').Config} */
export default {
  content: [
      "./src/**/*.{html,js,ts,jsx,tsx}", // Example for files inside a 'src' folder
      "./*.html", // Example for HTML files in the root
  ],
  theme: {
    extend: {
        fontFamily: {
            // This creates the class: font-montserrat
            montserrat: ['Montserrat', 'sans-serif'],
        },
    },
  },
  plugins: [],
}

