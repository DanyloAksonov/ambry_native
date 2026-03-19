import {useContext} from 'react';
import {AuthContext} from '@auth/context/AuthContext';
import {AuthContextValue} from '@auth/types/auth.types';

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
