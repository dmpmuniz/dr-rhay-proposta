/** Tokens de design: ver docs/spec.md §3. Regenerar CSS com `npm run build:css`. */
module.exports = {
  content: ['./public/**/*.html', './public/assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1B2618', deep: '#121A10', soft: '#273623' },
        sand: { DEFAULT: '#F4EFE6', warm: '#EAE2D3', light: '#FAF7F2' },
        graphite: '#1E1F1E',
        // terracota escurecida para WCAG AA (texto 5,3:1 na areia); 'light' só sobre fundo verde (5:1); marca original #B05E3C fica no anel de foco
        terracotta: { DEFAULT: '#994E30', hover: '#7F3F26', soft: '#F5E6DF', light: '#D07B57' },
        sage: { DEFAULT: '#6F7F63', light: '#D9E1D3' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
