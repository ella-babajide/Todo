/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
    extend: {
      screens: {
        'max-xs': { 'max': '480px' },
        'max-sm': { 'max': '639px' },
        'max-md': { 'max': '768px' },
        'max-lg': { 'max': '1043px' },
      },
    },
	},
  plugins: [],

};