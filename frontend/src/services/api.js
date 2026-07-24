import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Service to execute URL audit against backend endpoint.
 */
export async function performAudit(url) {
  try {
    const response = await axios.post(`${API_BASE_URL}/audit`, { url }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Server failed to process URL audit.');
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('Audit request timed out. Target website took too long to respond.');
    }
    throw new Error(error.message || 'Failed to connect to audit server. Ensure backend is running.');
  }
}
