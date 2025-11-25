export interface Rol {
  id: number;
  nombre: string;
}

export interface Usuario {
  id?: number;
  username: string;
  password: string;
  rol: Rol;
}