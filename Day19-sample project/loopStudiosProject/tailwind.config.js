/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    fontFamily: {
      sans: ['Alata', 'Josefin Sans']
    },
    fontSize:{
      sm: ['15px'],"3xl": ["3rem", { lineHeight: "1" }],
    },
    extend: {
      backgroundImage : {
        'section-one-mobile-image' : "url(/images/mobile/image-hero.jpg)",
        'section-one-desktop-image' : "url(/images/desktop/image-hero.jpg)"
      }
    },
  },
  plugins: [],
};
