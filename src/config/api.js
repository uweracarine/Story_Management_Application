// API Configuration
// Update this URL to match your backend
export const API_URL = "https://sms-express-app-1-production-a843.up.railway.app";

// Uncomment the line below for local development
// export const API_URL = "http://localhost:3000";

// Test if the API is accessible
export const testConnection = async () => {
  try {
    const response = await fetch(`${API_URL}/stories`);
    if (response.ok) {
      console.log("✓ API connection successful");
      return true;
    } else {
      console.error(`✗ API returned status: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.error("✗ API connection failed:", error.message);
    return false;
  }
};
