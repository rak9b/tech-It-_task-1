import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
  lastLogin: string;
}

interface UsersState {
  users: User[];
  filteredUsers: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  roleFilter: string;
  currentPage: number;
  usersPerPage: number;
  totalUsers: number;
}

const initialState: UsersState = {
  users: [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      status: 'active',
      createdAt: '2023-01-01',
      lastLogin: '2023-08-01',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'Editor',
      status: 'active',
      createdAt: '2023-01-15',
      lastLogin: '2023-07-30',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'Viewer',
      status: 'inactive',
      createdAt: '2023-02-01',
      lastLogin: '2023-06-15',
    },
    {
      id: '4',
      name: 'Sarah Williams',
      email: 'sarah@example.com',
      role: 'Editor',
      status: 'active',
      createdAt: '2023-02-15',
      lastLogin: '2023-07-25',
    },
    {
      id: '5',
      name: 'David Brown',
      email: 'david@example.com',
      role: 'Viewer',
      status: 'inactive',
      createdAt: '2023-03-01',
      lastLogin: '2023-05-20',
    },
    {
      id: '6',
      name: 'Emily Davis',
      email: 'emily@example.com',
      role: 'Admin',
      status: 'inactive',
      createdAt: '2023-03-15',
      lastLogin: '2023-07-10',
    },
    {
      id: '7',
      name: 'Michael Wilson',
      email: 'michael@example.com',
      role: 'Editor',
      status: 'active',
      createdAt: '2023-04-01',
      lastLogin: '2023-07-28',
    },
    {
      id: '8',
      name: 'Emma Taylor',
      email: 'emma@example.com',
      role: 'Viewer',
      status: 'inactive',
      createdAt: '2023-04-15',
      lastLogin: '2023-06-01',
    },
    {
      id: '9',
      name: 'James Anderson',
      email: 'james@example.com',
      role: 'Admin',
      status: 'active',
      createdAt: '2023-05-01',
      lastLogin: '2023-07-20',
    },
    {
      id: '10',
      name: 'Olivia Martinez',
      email: 'olivia@example.com',
      role: 'Editor',
      status: 'inactive',
      createdAt: '2023-05-15',
      lastLogin: '2023-06-30',
    },
    {
      id: '11',
      name: 'William Thompson',
      email: 'william@example.com',
      role: 'Viewer',
      status: 'active',
      createdAt: '2023-06-01',
      lastLogin: '2023-07-15',
    },
    {
      id: '12',
      name: 'Sophia Garcia',
      email: 'sophia@example.com',
      role: 'Admin',
      status: 'inactive',
      createdAt: '2023-06-15',
      lastLogin: '2023-07-05',
    },
  ],
  filteredUsers: [],
  loading: false,
  error: null,
  searchTerm: '',
  roleFilter: 'all',
  currentPage: 1,
  usersPerPage: 6,
  totalUsers: 12,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
      state.filteredUsers = filterUsers(state);
      state.totalUsers = state.filteredUsers.length;
    },
    setRoleFilter: (state, action: PayloadAction<string>) => {
      state.roleFilter = action.payload;
      state.currentPage = 1;
      state.filteredUsers = filterUsers(state);
      state.totalUsers = state.filteredUsers.length;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    toggleUserStatus: (state, action: PayloadAction<string>) => {
      const userId = action.payload;
      state.users = state.users.map(user => 
        user.id === userId 
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user
      );
      state.filteredUsers = filterUsers(state);
    },
    addUser: (state, action: PayloadAction<Omit<User, 'id' | 'createdAt'>>) => {
      const newUser = {
        ...action.payload,
        id: (state.users.length + 1).toString(),
        createdAt: new Date().toISOString().split('T')[0],
      };
      state.users.push(newUser);
      state.filteredUsers = filterUsers(state);
      state.totalUsers = state.filteredUsers.length;
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const updatedUser = action.payload;
      state.users = state.users.map(user => 
        user.id === updatedUser.id ? updatedUser : user
      );
      state.filteredUsers = filterUsers(state);
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      const userId = action.payload;
      state.users = state.users.filter(user => user.id !== userId);
      state.filteredUsers = filterUsers(state);
      state.totalUsers = state.filteredUsers.length;
    },
    initializeFilteredUsers: (state) => {
      state.filteredUsers = filterUsers(state);
      state.totalUsers = state.filteredUsers.length;
    },
  },
});

// Helper function to filter users based on search term and role filter
const filterUsers = (state: UsersState) => {
  return state.users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(state.searchTerm.toLowerCase()) || 
      user.email.toLowerCase().includes(state.searchTerm.toLowerCase());
      
    const matchesRole = state.roleFilter === 'all' || user.role === state.roleFilter;
    
    return matchesSearch && matchesRole;
  });
};

export const { 
  setSearchTerm, 
  setRoleFilter, 
  setCurrentPage, 
  toggleUserStatus,
  addUser,
  updateUser,
  deleteUser,
  initializeFilteredUsers
} = userSlice.actions;

export default userSlice.reducer;