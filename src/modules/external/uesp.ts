import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

export class UESPClient {
  private baseUrl: string = process.env.UESP_BASE_URL || 'https://us.uesp.net';

  async search(query: string): Promise<string[]> {
    try {
      console.log(`Searching UESP for: ${query}`);

      // This will eventually be a full scraper.
      // For now, we'll perform a basic GET and return a placeholder
      // indicating the request was successful.
      const response = await axios.get(`${this.baseUrl}/wiki/index.php?search=${encodeURIComponent(query)}`);

      // Just return a message for now to confirm connectivity
      return [`Search successful for "${query}". Results found at ${response.request.response.url}`];
    } catch (error) {
      console.error('Error searching UESP:', error);
      return [`Error searching UESP for "${query}". Please check your connection.`];
    }
  }

  async getLore(page: string): Promise<string> {
    try {
      const response = await axios.get(`${this.baseUrl}/wiki/${page}`);
      // Basic text extraction (this will need a proper parser later)
      return response.data.substring(0, 2000) + "...";
    } catch (error) {
      return `Error fetching lore for ${page}: ${error}`;
    }
  }
}
