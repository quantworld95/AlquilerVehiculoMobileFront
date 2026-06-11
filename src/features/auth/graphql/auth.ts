import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      tokenType
      expiresIn
      usuario {
        idUsuario
        nombre
        apellido
        correo
        telefono
        fechaNacimiento
        direccion
        tipoDocumentoIdentidad
        numeroDocumentoIdentidad
        estado
        tipoUsuario
        numeroLicencia
        categoriaLicencia
        fechaVencimientoLicencia
        cargo
        roles
        permisos
      }
    }
  }
`;

export const REGISTER_CLIENT_MUTATION = gql`
  mutation RegistrarCliente($input: RegistrarClienteInput!) {
    registrarCliente(input: $input) {
      idUsuario
      tipoUsuario
      nombre
      apellido
      correo
      telefono
      fechaNacimiento
      direccion
      tipoDocumentoIdentidad
      numeroDocumentoIdentidad
      estado
      numeroLicencia
      categoriaLicencia
      fechaVencimientoLicencia
      roles {
        idRol
        nombre
      }
    }
  }
`;

export type AuthenticatedUser = {
  idUsuario: string | number;
  nombre: string;
  apellido: string;
  correo: string;
  telefono?: string | null;
  fechaNacimiento?: string | null;
  direccion?: string | null;
  tipoDocumentoIdentidad: string;
  numeroDocumentoIdentidad: string;
  estado: string;
  tipoUsuario: string;
  numeroLicencia?: string | null;
  categoriaLicencia?: string | null;
  fechaVencimientoLicencia?: string | null;
  cargo?: string | null;
  roles: string[];
  permisos: string[];
};

export type LoginInput = {
  correo: string;
  password: string;
};

export type LoginMutationData = {
  login: {
    token: string;
    tokenType: string;
    expiresIn: number;
    usuario: AuthenticatedUser;
  };
};

export type LoginMutationVariables = {
  input: LoginInput;
};

export type RegisterClientInput = {
  nombre: string;
  apellido: string;
  correo: string;
  telefono?: string;
  fechaNacimiento?: string;
  direccion?: string;
  tipoDocumentoIdentidad: string;
  numeroDocumentoIdentidad: string;
  password: string;
  numeroLicencia: string;
  categoriaLicencia: string;
  fechaVencimientoLicencia: string;
};

export type RegisterClientMutationData = {
  registrarCliente: {
    idUsuario: string | number;
    tipoUsuario: string;
    nombre: string;
    apellido: string;
    correo: string;
    telefono?: string | null;
    fechaNacimiento?: string | null;
    direccion?: string | null;
    tipoDocumentoIdentidad: string;
    numeroDocumentoIdentidad: string;
    estado: string;
    numeroLicencia?: string | null;
    categoriaLicencia?: string | null;
    fechaVencimientoLicencia?: string | null;
    roles: Array<{
      idRol: string | number;
      nombre: string;
    }>;
  };
};

export type RegisterClientMutationVariables = {
  input: RegisterClientInput;
};
