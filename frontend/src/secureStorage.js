import CryptoJS from "crypto-js";

// const SECRET_KEY = import.meta.env.VITE_APP_SECRET_KEY; // should come from env/server ideally
const SECRET_KEY = "my-strong-secret-key-123"; // should come from env/server ideally
// const SECRET_KEY = "my-strong-secret-key-123"; // should come from env/server ideally

// Encrypt and store
export function setSecureItem(key, value) {
  const stringValue = typeof value === "string" ? value : JSON.stringify(value);
  const encrypted = CryptoJS.AES.encrypt(stringValue, SECRET_KEY).toString();
  localStorage.setItem(key, encrypted);
}

// Decrypt and read
export function getSecureItem(key) {
  const encrypted = localStorage.getItem(key);
  if (!encrypted) return null;

  try {
    const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    // Try parsing back into object, fallback to raw string
    try {
      return decrypted;
    } catch {
      return decrypted;
    }
  } catch (e) {
    console.error("Decryption failed:", e);
    return null;
  }
}

// Remove item
export function removeSecureItem(key) {
  localStorage.removeItem(key);
}
