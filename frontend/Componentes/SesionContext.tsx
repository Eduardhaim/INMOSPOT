import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { DatosSesion } from '../Modelos/Usuarios';

type SesionContextoType = {
  sesion: DatosSesion | null;
  iniciarSesion: (datos: DatosSesion) => void;
  cerrarSesion: () => void;
};

const SesionContexto = createContext<SesionContextoType | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export function SesionProvider({ children }: Props) {
  const [sesion, setSesion] = useState<DatosSesion | null>(null);

  const iniciarSesion = (datos: DatosSesion) => setSesion(datos);
  const cerrarSesion = () => setSesion(null);

  return (
    <SesionContexto.Provider value={{ sesion, iniciarSesion, cerrarSesion }}>
      {children}
    </SesionContexto.Provider>
  );
}

export function useSesion() {
  const contexto = useContext(SesionContexto);

  if (!contexto) {
    throw new Error('useSesion debe utilizarse dentro de SesionProvider');
  }

  return contexto;
}
