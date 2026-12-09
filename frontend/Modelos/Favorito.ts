import { Propiedad } from "./Propiedad";

export interface Favorito {
  id: number;
  propiedadId: number;
  propiedad: Propiedad | null;
}

export interface FavoritoPayload {
  propiedadId: number;
}