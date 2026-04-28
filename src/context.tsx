import * as React from 'react';
import { createContext, useContext } from 'react';
import { useChecklistState } from './state';

type ChecklistContextType = ReturnType<typeof useChecklistState>;

const ChecklistContext = createContext<ChecklistContextType | null>(null);

export function ChecklistProvider({ children }: { children: React.ReactNode }) {
  const state = useChecklistState();
  return (
    <ChecklistContext.Provider value={state}>
      {children}
    </ChecklistContext.Provider>
  );
}

export function useChecklist() {
  const ctx = useContext(ChecklistContext);
  if (!ctx) throw new Error('useChecklist must be used within ChecklistProvider');
  return ctx;
}
