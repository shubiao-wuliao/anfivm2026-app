import { useAppConfig } from "../hooks/useAppConfig";
import RecorridoContador from "./RecorridoContador";
import Recorrido2026 from "./Recorrido2026";
import { Box, CircularProgress } from "@mui/material";

/**
 * Componente dinámico que lee /public/config.json
 * y decide qué componente mostrar según el estado
 */
export default function RecorridoDinamico() {
  const { config, loading } = useAppConfig();

  // Mientras carga la configuración
  if (loading || !config) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Decide qué componente mostrar según config.estado
  if (config.estado === "recorrido_habilitado") {
    return <Recorrido2026 config={config} />;
  }

  // Por defecto muestra el contador
  return <RecorridoContador config={config} />;
}
