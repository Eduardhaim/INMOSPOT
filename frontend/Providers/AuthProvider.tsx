import { useState } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { Usuario } from "../Modelos/Usuarios";

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useState<string | null>(null);

  const [usuario, setUsuario] =
    useState<Usuario | null>(null);

  return (
    <AuthContext.Provider
      value={{
        token,
        usuario,
        setToken,
        setUsuario,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}