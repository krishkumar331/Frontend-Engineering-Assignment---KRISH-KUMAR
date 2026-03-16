import { create } from 'zustand';

export type Department = 'Ministry of Health' | 'Ministry of Agriculture' | 'Ministry of Finance' | 'Ministry of Education';
export type Role = 'Admin' | 'Viewer';

interface AppState {
  department: Department;
  setDepartment: (dept: Department) => void;
  role: Role;
  setRole: (role: Role) => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (isOpen: boolean) => void;
  toggleCommandPalette: () => void;
  
  // Data Grid Filters for AI Context
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  department: 'Ministry of Health',
  setDepartment: (dept) => set({ department: dept }),
  role: 'Viewer',
  setRole: (role) => set({ role }),
  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (isOpen) => set({ isCommandPaletteOpen: isOpen }),
  toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
  
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  categoryFilter: 'All',
  setCategoryFilter: (category) => set({ categoryFilter: category }),
}));
