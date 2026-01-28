import { useState, useEffect } from "react";

/**
 * Hook para cargar y usar la configuración desde /public/config.json
 */
export const useAppConfig = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const response = await fetch("/config.json?t=" + Date.now()); // Cache busting
        if (response.ok) {
          const data = await response.json();
          setConfig(data);
          console.log("✅ Configuración cargada:", data);
        } else {
          throw new Error("No se pudo cargar config.json");
        }
      } catch (error) {
        console.warn("⚠️ Usando configuración por defecto");
        // Configuración por defecto
        setConfig({
          estado: "convocatoria_cerrada",
          fechaObjetivoRecorrido: "2025-12-16T10:00:00",
          mapa: {
            archivoKML: "/recorrido2026.kml",
            centroDefault: [-32.41469454047811, -63.2423299238929],
            zoomDefault: 13,
          },
          sponsors: {
            intervaloRotacion: 5000,
          },
        });
      } finally {
        setLoading(false);
      }
    };

    loadConfig();
  }, []);

  return { config, loading };
};
