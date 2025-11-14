import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types';

interface AuthContextProps {
  currentUser: User | null;
  users: User[];
  login: (username: string) => boolean;
  logout: () => void;
  addUser: (username: string) => void;
  deleteUser: (username: string) => void;
  toggleAdminStatus: (username: string) => void;
}

export const AuthContext = createContext<AuthContextProps | undefined>(undefined);

const defaultAdmin: User = { username: 'vsudhir', isAdmin: true };

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const storedUser = sessionStorage.getItem('currentUser');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const storedUsers = localStorage.getItem('users');
      const parsedUsers = storedUsers ? JSON.parse(storedUsers) : [];
      if (!parsedUsers.some((u: User) => u.username === defaultAdmin.username)) {
        return [defaultAdmin, ...parsedUsers];
      }
      // Ensure default admin always has admin rights
      return parsedUsers.map((u: User) => u.username === defaultAdmin.username ? defaultAdmin : u);
    } catch {
      return [defaultAdmin];
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      sessionStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const login = useCallback((username: string): boolean => {
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (user) {
      setCurrentUser(user);
      navigate('/');
      return true;
    }
    return false;
  }, [users, navigate]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    navigate('/login');
  }, [navigate]);

  const addUser = useCallback((username: string) => {
    if (!users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      setUsers(prev => [...prev, { username, isAdmin: false }]);
    } else {
      alert('User with that username already exists.');
    }
  }, [users]);
  
  const deleteUser = useCallback((username: string) => {
    if (username === defaultAdmin.username) {
        alert('Cannot delete the default admin user.');
        return;
    }
    if (window.confirm(`Are you sure you want to delete user "${username}"?`)) {
        setUsers(prev => prev.filter(u => u.username !== username));
    }
  }, []);

  const toggleAdminStatus = useCallback((username: string) => {
    if (username === defaultAdmin.username) {
      alert('Cannot change the admin status of the default admin.');
      return;
    }
    setUsers(prev =>
      prev.map(u =>
        u.username === username ? { ...u, isAdmin: !u.isAdmin } : u
      )
    );
  }, []);


  return (
    <AuthContext.Provider value={{ currentUser, users, login, logout, addUser, deleteUser, toggleAdminStatus }}>
      {children}
    </AuthContext.Provider>
  );
};
