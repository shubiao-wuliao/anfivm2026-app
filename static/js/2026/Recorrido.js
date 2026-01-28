import { Box, Button, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import MapaInteractivo from "./MapaInteractivo";

export default function Recorrido() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");

  const handleVerConvocatoria = () => {
    window.open("/pliego.pdf", "_blank");
  };

  const handleParticipar = () => {
    // Navegar al formulario de participar
    navigate("/recorrido/participar");
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "calc(100vh - 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <MapaInteractivo imageUrl="/image.png" />

      {/* Botones flotantes */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: "20px", sm: "30px", md: "40px" },
          right: { xs: "20px", sm: "30px", md: "40px" },
          display: "flex",
          flexDirection: "column",
          gap: { xs: "12px", sm: "16px" },
          zIndex: 100,
        }}
      >
        <Button
          variant="contained"
          onClick={handleVerConvocatoria}
          sx={{
            backgroundColor: "#220015",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            borderRadius: "8px",
            px: { xs: "16px", sm: "20px" },
            py: { xs: "10px", sm: "12px" },
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: "bold",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#2d001f",
              transform: "scale(1.05)",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.4)",
            },
          }}
        >
          Ver Convocatoria
        </Button>
        <Button
          variant="contained"
          onClick={handleParticipar}
          sx={{
            backgroundColor: "#D4A646",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            borderRadius: "8px",
            px: { xs: "16px", sm: "20px" },
            py: { xs: "10px", sm: "12px" },
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: "bold",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#C4962F",
              transform: "scale(1.05)",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.4)",
            },
          }}
        >
          Participar
        </Button>
      </Box>
    </Box>
  );
}
