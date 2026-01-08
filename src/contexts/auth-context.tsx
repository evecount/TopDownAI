
'use client';

import type { User, UserRole } from '@/lib/types';
import { users } from '@/lib/data';
import { createContext, useState, useMemo, ReactNode, useCallback } from 'react';

type AuthContextType = {
  user: User;
  switchUser: (role: UserRole) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(users.find(u => u.role === 'client')!);

  const switchUser = useCallback((role: UserRole) => {
    const userToSwitch = users.find(u => u.role === role);
    if (userToSwitch) {
      setCurrentUser(userToSwitch);
    }
  }, []);

  const value = useMemo(() => ({
    user: currentUser,
    switchUser,
  }), [currentUser, switchUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
