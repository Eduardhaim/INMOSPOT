import { createContext } from "react";
import { Favorito } from "../Modelos/Favorito";
import { ArchivoImagenLocal, Fotografia } from "../Modelos/Fotografia";
import {
  FiltrosPropiedad,
  Propiedad,
  PropiedadPayload,
} from "../Modelos/Propiedad";

export interface PropiedadesContextType {
  propiedades: Propiedad[];
  propiedadSeleccionada: Propiedad | null;
  modoEdicion: boolean;
  filtros: FiltrosPropiedad;
  fotos: Fotografia[];
  favoritos: Favorito[];
  cargando: boolean;
  setFiltros: (nuevosFiltros: FiltrosPropiedad) => void;
  limpiarFiltros: () => Promise<void>;
  cargarPropiedades: () => Promise<void>;
  buscarPropiedades: () => Promise<void>;
  cargarDetallePropiedad: (id: number) => Promise<void>;
  seleccionarPropiedad: (propiedad: Propiedad | null, editar?: boolean) => void;
  crearPropiedad: (payload: PropiedadPayload) => Promise<boolean>;
  actualizarPropiedad: (id: number, payload: PropiedadPayload) => Promise<boolean>;
  cambiarEstadoPropiedad: (
    id: number,
    estado: "disponible" | "reservada"
  ) => Promise<boolean>;
  eliminarPropiedad: (id: number) => Promise<boolean>;
  cargarFotos: (propiedadId: number) => Promise<void>;
  agregarFotoUrl: (propiedadId: number, url: string) => Promise<boolean>;
  subirFotoArchivo: (
    propiedadId: number,
    archivo: ArchivoImagenLocal
  ) => Promise<boolean>;
  eliminarFoto: (fotoId: number, propiedadId: number) => Promise<boolean>;
  cargarFavoritos: () => Promise<void>;
  agregarFavorito: (propiedadId: number) => Promise<boolean>;
  eliminarFavorito: (favoritoId: number) => Promise<boolean>;
}

export const PropiedadesContext = createContext<PropiedadesContextType>(
  {} as PropiedadesContextType
);