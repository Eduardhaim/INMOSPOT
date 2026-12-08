export interface Fotografia {
  id: number;
  url: string;
  propiedadId: number;
}

export interface FotografiaUrlPayload {
  url: string;
  propiedadId: number;
}

export interface FotografiaResponse {
  mensaje: string;
  fotografia: Fotografia;
}

export interface ArchivoImagenLocal {
  uri: string;
  name: string;
  type: string;
}