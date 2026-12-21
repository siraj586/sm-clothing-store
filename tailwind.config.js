/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      // قاعدة 60-30-10: الأبيض (أو الكحلي الغامق بالـ dark mode) للخلفيات،
      // الكحلي للنصوص والـ navbar والكروت، والكاميل بس للأشيا اللي بدنا الزبون يكبس عليها
      colors: {
        // black صار كحلي الـ brand، فكل bg-black و text-black بالموقع صاروا كحلي
        black: '#292f52',
        // رماديات مايلة عالكحلي، و gray-900 هو خلفية الـ dark mode
        gray: {
          50: '#f6f7fa',
          100: '#eef0f5',
          200: '#dfe2eb',
          300: '#c5c9d8',
          400: '#9399b3',
          500: '#6b7191',
          600: '#525874',
          700: '#3a4062',
          800: '#232846',
          900: '#161a2e',
          950: '#0e1120',
        },
        // الكاميل: خلفية للأزرار مع نص كحلي، وما منكتب فيه نص صغير عالأبيض
        // dark: للأيقونات عالأبيض لأنو تباينه أعلى، light: للـ hover وللـ dark mode
        accent: {
          DEFAULT: '#c8a165',
          light: '#d4b07a',
          dark: '#9c7a43',
        },
      },
    },
  },
  plugins: [],
}