/**
 * Authentication Service
 * 
 * TODO: Firebase Migration
 * Replace localStorage auth with Firebase Auth:
 * - login() → signInWithEmailAndPassword()
 * - register() → createUserWithEmailAndPassword()
 * - logout() → signOut()
 * - isAuthenticated() → onAuthStateChanged()
 * - getCurrentUser() → auth.currentUser
 */

import storageService from './storageService';

const AUTH_KEY = 'termmap_auth';
const USERS_KEY = 'termmap_users';

class AuthService {
  /**
   * Mock login
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<{success: boolean, user?: object, error?: string}>}
   */
  async login(email, password) {
    try {
      // Get registered users
      const users = await storageService.getItem(USERS_KEY) || [];
      
      // Find user
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        return { success: false, error: 'Invalid email or password' };
      }

      // Store auth session (remove password from stored data)
      const authData = {
        id: user.id,
        email: user.email,
        name: user.name,
        loginTime: new Date().toISOString()
      };
      
      await storageService.setItem(AUTH_KEY, authData);
      
      return { success: true, user: authData };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  }

  /**
   * Mock registration
   * @param {object} userData - User data {email, password, name}
   * @returns {Promise<{success: boolean, user?: object, error?: string}>}
   */
  async register({ email, password, name }) {
    try {
      // Get existing users
      const users = await storageService.getItem(USERS_KEY) || [];
      
      // Check if email already exists
      if (users.some(u => u.email === email)) {
        return { success: false, error: 'Email already registered' };
      }

      // Create new user
      const newUser = {
        id: `user_${Date.now()}`,
        email,
        password, // TODO: In production, never store plain passwords!
        name,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      await storageService.setItem(USERS_KEY, users);

      // Auto login after registration
      const authData = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        loginTime: new Date().toISOString()
      };
      
      await storageService.setItem(AUTH_KEY, authData);

      return { success: true, user: authData };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed' };
    }
  }

  /**
   * Logout user
   * @returns {Promise<boolean>}
   */
  async logout() {
    try {
      await storageService.removeItem(AUTH_KEY);
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      return false;
    }
  }

  /**
   * Check if user is authenticated
   * @returns {Promise<boolean>}
   */
  async isAuthenticated() {
    const user = await storageService.getItem(AUTH_KEY);
    return !!user;
  }

  /**
   * Get current user
   * @returns {Promise<object|null>}
   */
  async getCurrentUser() {
    return await storageService.getItem(AUTH_KEY);
  }

  /**
   * Initialize demo user (for testing)
   */
  async initializeDemoUser() {
    const users = await storageService.getItem(USERS_KEY) || [];
    
    // Add demo user if not exists
    if (!users.some(u => u.email === 'demo@school.com')) {
      users.push({
        id: 'user_demo',
        email: 'demo@school.com',
        password: 'demo123',
        name: 'Demo User',
        createdAt: new Date().toISOString()
      });
      await storageService.setItem(USERS_KEY, users);
    }
  }
}

export default new AuthService();
