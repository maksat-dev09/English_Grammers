import { User } from '../types';
import { getStorageItem, setStorageItem, removeStorageItem, StorageKeys } from '../utils/storage';
import { isValidEmail, isValidPassword } from '../utils/validation';

interface RegisterData {
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface StoredUser extends User {
  password: string;
}

const USERS_KEY = 'grammar-master-users';

function getAllUsers(): StoredUser[] {
  return getStorageItem<StoredUser[]>(USERS_KEY) || [];
}

function saveUser(user: StoredUser): void {
  const users = getAllUsers();
  users.push(user);
  setStorageItem(USERS_KEY, users);
}

function findUserByEmail(email: string): StoredUser | null {
  const users = getAllUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function register(data: RegisterData): { success: boolean; error?: string; user?: User } {
  const { email, password } = data;
  
  // Validate email
  if (!isValidEmail(email)) {
    return { success: false, error: 'Некорректный email' };
  }
  
  // Validate password
  if (!isValidPassword(password)) {
    return { success: false, error: 'Пароль должен содержать минимум 6 символов' };
  }
  
  // Check if user exists
  if (findUserByEmail(email)) {
    return { success: false, error: 'Пользователь с таким email уже существует' };
  }
  
  // Create user
  const user: StoredUser = {
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    email,
    password, // In real app, this would be hashed
    role: 'user',
    createdAt: new Date().toISOString(),
  };
  
  saveUser(user);
  
  // Set current user
  const { password: _, ...userWithoutPassword } = user;
  setStorageItem(StorageKeys.USER, userWithoutPassword);
  
  return { success: true, user: userWithoutPassword };
}

export function login(data: LoginData): { success: boolean; error?: string; user?: User } {
  const { email, password } = data;
  
  // Find user
  const storedUser = findUserByEmail(email);
  
  if (!storedUser) {
    return { success: false, error: 'Неверный email или пароль' };
  }
  
  // Check password
  if (storedUser.password !== password) {
    return { success: false, error: 'Неверный email или пароль' };
  }
  
  // Set current user
  const { password: _, ...userWithoutPassword } = storedUser;
  setStorageItem(StorageKeys.USER, userWithoutPassword);
  
  return { success: true, user: userWithoutPassword };
}

export function logout(): void {
  removeStorageItem(StorageKeys.USER);
}

export function getCurrentUser(): User | null {
  return getStorageItem<User>(StorageKeys.USER);
}

export function isAdmin(user: User | null): boolean {
  return user?.role === 'admin';
}

// Create admin account on first run if it doesn't exist
export function ensureAdminExists(): void {
  const adminEmail = 'admin@grammar-master.com';
  const existingAdmin = findUserByEmail(adminEmail);
  
  if (!existingAdmin) {
    const admin: StoredUser = {
      id: 'admin-001',
      email: adminEmail,
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString(),
    };
    saveUser(admin);
  }
}
