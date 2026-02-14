/**
 * Storage Service - localStorage wrapper
 * 
 * TODO: Firebase Migration
 * Replace localStorage operations with Firestore:
 * - getItem() → db.collection().doc().get()
 * - setItem() → db.collection().doc().set()
 * - removeItem() → db.collection().doc().delete()
 */

class StorageService {
  /**
   * Get item from storage
   * @param {string} key - Storage key
   * @returns {Promise<any>} - Parsed JSON data or null
   */
  async getItem(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting item ${key}:`, error);
      return null;
    }
  }

  /**
   * Set item in storage
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   * @returns {Promise<boolean>} - Success status
   */
  async setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting item ${key}:`, error);
      return false;
    }
  }

  /**
   * Remove item from storage
   * @param {string} key - Storage key
   * @returns {Promise<boolean>} - Success status
   */
  async removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing item ${key}:`, error);
      return false;
    }
  }

  /**
   * Clear all storage
   * @returns {Promise<boolean>} - Success status
   */
  async clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }
}

export default new StorageService();
