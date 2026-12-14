const destinationEmail = import.meta.env.VITE_FORMSUBMIT_EMAIL?.trim() ?? '';
const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(destinationEmail);

export const formSubmitEndpoint = isValidEmail
  ? `https://formsubmit.co/ajax/${destinationEmail}`
  : null;
