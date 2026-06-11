import { create } from 'zustand';

import {
  AuthenticatedUser,
  LOGIN_MUTATION,
  LoginMutationData,
  LoginMutationVariables,
  RegisterClientInput,
  REGISTER_CLIENT_MUTATION,
  RegisterClientMutationData,
  RegisterClientMutationVariables,
} from '../features/auth/graphql/auth';
import { authApolloClient } from '../services/graphql/authClient';

export type AuthUser = {
  id: string;
  clienteId: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  documentType: string;
  documentNumber: string;
  status: string;
  licenseNumber: string;
  licenseCategory: string;
  licenseExpirationDate: string;
  position: string;
  roles: string[];
  permissions: string[];
  scenario: 'validated' | 'new';
  documentStatus: 'approved' | 'pending';
};

type AuthState = {
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  error: string | null;
  user: AuthUser | null;
  pendingRedirect: string | null;
  login: (correo: string, password: string) => Promise<void>;
  registerCliente: (input: RegisterClientInput) => Promise<void>;
  clearError: () => void;
  markDocumentsApproved: () => void;
  signOut: () => void;
  setPendingRedirect: (screen: string | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: false,
  token: null,
  error: null,
  user: null,
  pendingRedirect: null,
  login: async (correo, password) => {
    set({ error: null, isLoading: true });

    try {
      const result = await authApolloClient.mutate<LoginMutationData, LoginMutationVariables>({
        mutation: LOGIN_MUTATION,
        variables: {
          input: {
            correo,
            password,
          },
        },
      });

      const payload = result.data?.login;

      if (!payload) {
        throw new Error('No se recibio respuesta de autenticacion.');
      }

      set({
        isAuthenticated: true,
        isLoading: false,
        token: payload.token,
        user: mapAuthenticatedUser(payload.usuario, 'validated', 'approved'),
      });
    } catch (error) {
      set({
        error: getErrorMessage(error),
        isAuthenticated: false,
        isLoading: false,
        token: null,
        user: null,
      });
      throw error;
    }
  },
  registerCliente: async (input) => {
    set({ error: null, isLoading: true });

    try {
      await authApolloClient.mutate<RegisterClientMutationData, RegisterClientMutationVariables>({
        mutation: REGISTER_CLIENT_MUTATION,
        variables: { input },
      });

      const loginResult = await authApolloClient.mutate<LoginMutationData, LoginMutationVariables>({
        mutation: LOGIN_MUTATION,
        variables: {
          input: {
            correo: input.correo,
            password: input.password,
          },
        },
      });

      const payload = loginResult.data?.login;

      if (!payload) {
        throw new Error('La cuenta fue creada, pero no se pudo iniciar sesion.');
      }

      set({
        isAuthenticated: true,
        isLoading: false,
        token: payload.token,
        user: mapAuthenticatedUser(payload.usuario, 'new', 'pending'),
      });
    } catch (error) {
      set({
        error: getErrorMessage(error),
        isAuthenticated: false,
        isLoading: false,
        token: null,
        user: null,
      });
      throw error;
    }
  },
  clearError: () => set({ error: null }),
  markDocumentsApproved: () =>
    set((state) => ({
      user: state.user ? { ...state.user, documentStatus: 'approved' } : null,
    })),
  signOut: () => set({ error: null, isAuthenticated: false, token: null, user: null, pendingRedirect: null }),
  setPendingRedirect: (screen) => set({ pendingRedirect: screen }),
}));

function mapAuthenticatedUser(
  usuario: AuthenticatedUser,
  scenario: AuthUser['scenario'],
  documentStatus: AuthUser['documentStatus'],
): AuthUser {
  return {
    id: String(usuario.idUsuario),
    clienteId: Number(usuario.idUsuario),
    name: `${usuario.nombre} ${usuario.apellido}`.trim(),
    email: usuario.correo,
    phone: usuario.telefono ?? '',
    address: usuario.direccion ?? '',
    firstName: usuario.nombre,
    lastName: usuario.apellido,
    birthDate: usuario.fechaNacimiento ?? '',
    documentType: usuario.tipoDocumentoIdentidad,
    documentNumber: usuario.numeroDocumentoIdentidad,
    status: usuario.estado,
    licenseNumber: usuario.numeroLicencia ?? '',
    licenseCategory: usuario.categoriaLicencia ?? '',
    licenseExpirationDate: usuario.fechaVencimientoLicencia ?? '',
    position: usuario.cargo ?? '',
    roles: usuario.roles,
    permissions: usuario.permisos,
    scenario,
    documentStatus,
  };
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'No se pudo completar la autenticacion.';
}
