export type Pantalla =
  | "login"
  | "registro"
  | "perfil"
  | "clientes"
  | "detalleCliente"
  | "propiedades"
  | "detallePropiedad"
  | "formularioPropiedad"
  | "favoritos"
  | "solicitudes"
  | "operaciones"
  | "contratosPagos"
  | "reportes"
  | "actualizaciones";

export interface BannerEstadoData {
  tipo: "error" | "exito" | "info";
  texto: string;
}

export interface ConfigModalConfirmacion {
  visible: boolean;
  titulo: string;
  mensaje: string;
  textoConfirmar: string;
  alConfirmar: (() => unknown) | null;
}