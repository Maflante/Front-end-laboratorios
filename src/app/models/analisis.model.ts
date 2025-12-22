export interface Laboratorio {
  id: number;
  nombre: string;
  fechaRegistro: string;
}

export interface Analisis {
  id: number;
  nombre: string;
  descripcion: string;
  estado?: string;
  fecha?: string;
  laboratorio?: Laboratorio;
}