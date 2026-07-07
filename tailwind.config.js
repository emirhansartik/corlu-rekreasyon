/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js,php}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // Ana lacivert (logo halkası + yazı rengi)
          blue: '#0f3e68',
          blueDark: '#0a2c4d',   // hover / koyu zeminler
          lightBlue: '#4db3e6',  // logo açık mavi detay
          // Vurgu turuncu (CTA / enerji)
          orange: '#f57c00',
          orangeDark: '#d32f2f', // hover / dikkat
          // Sarı (rozet detayı)
          yellow: '#fbc02d',
          // Nötr açık zemin
          light: '#f0f7fc',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}