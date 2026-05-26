/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sertena: {
          blue: {
            light: '#2563EB',
            DEFAULT: '#0F4C81', // HSL H azul SERTENA industrial
            dark: '#111827', // Gris-azul extremadamente oscuro para fondos de dashboard
            navy: '#1E3A8A', // Azul marino corporativo
          },
          green: {
            light: '#4ADE80',
            DEFAULT: '#10B981', // Verde brillante corporativo
            dark: '#059669', // Verde oscuro para estados de éxito/activación
          },
          accent: '#F59E0B', // Naranja/Ambar para advertencias o acentos pequeños
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
