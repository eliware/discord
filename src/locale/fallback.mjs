const resolveLocaleFallback = ({ locale, available }) =>
  available ? { locale, usedFallback: false } : { locale: "en-US", usedFallback: true };

export default resolveLocaleFallback;
