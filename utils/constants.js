export const API_BASE = "https://gvccbackend-2.onrender.com/api";



// API configuration
export const API = {
  BASE_URL: import.meta.env.VITE_API_URL || "https://gvccbackend-2.onrender.com/api",
  PRODUCTS: "/products",
  ENQUIRIES: "/enquiries",
  ADMIN_LOGIN: "/admin/login",
};

// Local storage keys
export const STORAGE_KEYS = {
  ADMIN_TOKEN: "admin_token",
};

// Theme colors
export const THEME = {
  PRIMARY: "#360185",
  SECONDARY: "#8F0177",
  ACCENT: "#DE1A58",
  HIGHLIGHT: "#F4B342",
};

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
};
