const host = import.meta.env.DEV
  ? "http://localhost:5173/images"
  : "https://creativeshowz.com/images";

export const API_HOST = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://creativeshowz.com";

export default host;
