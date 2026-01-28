import { useState, useEffect } from "react";
import { Box, Button, useMediaQuery, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import MapaInteractivo from "./MapaInteractivo";

export default function Recorrido2026({ config }) {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");
  const [first, setFirst] = useState(true);
  const [currentSponsorIndex, setCurrentSponsorIndex] = useState(
    Math.floor(Math.random() * 2)
  );

  // Sponsors 2026 - usar archivos de /public
  const sponsors = ["/sponsor1.jpeg", "/sponsor2.png"];

  // Valores de configuración con fallback
  const intervaloRotacion = config?.sponsors?.intervaloRotacion || 5000;

  // Rotar sponsors cada X segundos
  useEffect(() => {
    const sponsorTimer = setInterval(() => {
      setCurrentSponsorIndex((prevIndex) => (prevIndex + 1) % sponsors.length);
    }, intervaloRotacion);
    return () => clearInterval(sponsorTimer);
  }, [intervaloRotacion]);

  const handleVerConvocatoria = () => {
    window.open("/pliego.pdf", "_blank");
  };

  const handleParticipar = () => {
    navigate("/recorrido/participar");
  };

  // Prevenir scroll cuando el overlay está visible
  useEffect(() => {
    if (first) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [first]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "calc(100vh - 80px)",
        position: "relative",
        overflow: first ? "hidden" : "hidden", // Siempre sin scroll
      }}
    >
      {/* Overlay inicial con sponsors */}
      {first && (
        <Box
          sx={{
            position: "absolute",
            top: "0",
            left: "0",
            height: "100%",
            width: "100%",
            backdropFilter: "blur(10px)",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pt: { xs: "130px", sm: "200px" },
            backgroundColor: "rgba(0,0,0,0.5)",
            cursor: "pointer",
            px: { xs: "20px", sm: "20px" },
            boxSizing: "border-box",
          }}
          onClick={() => setFirst(false)}
        >
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              mt: "20px",
              fontWeight: { sm: "bold" },
              color: "white",
            }}
          >
            Mapa Recorrido Peñero 2026
          </Typography>
          <Typography
            variant="h6"
            sx={{
              textAlign: "center",
              fontSize: { xs: "18px", sm: "24px" },
              color: "white",
            }}
          >
            Encontrá el espacio que más te guste y disfrutá de la mejor música.
          </Typography>
          <Typography
            variant="h6"
            sx={{
              textAlign: "center",
              fontSize: { xs: "16px", sm: "24px" },
              mt: "20px",
              color: "white",
            }}
          >
            {isMobile
              ? "Pulsa para ver el recorrido."
              : "Hacé click para ver el recorrido."}
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: { xs: "40px", sm: "100px" },
              alignItems: "center",
              position: "absolute",
              bottom: "150px",
              left: "50%",
              transform: "translateX(-50%)",
              height: { xs: "100px", sm: "130px" },
              maxWidth: { xs: "200px", sm: "280px" },
              animation: "fadeIn 1s",
            }}
          >
            <img
              src={sponsors[currentSponsorIndex]}
              alt="sponsor"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>
      )}

      {/* Mapa Interactivo */}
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
        {/* <Button
                    variant="contained"
                    onClick={handleVerConvocatoria}
                    sx={{
                        backgroundColor: '#220015',
                        backdropFilter: 'blur(10px)',
                        color: '#FFFFFF',
                        borderRadius: '8px',
                        px: { xs: '16px', sm: '20px' },
                        py: { xs: '10px', sm: '12px' },
                        fontSize: { xs: '14px', sm: '16px' },
                        fontWeight: 'bold',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            backgroundColor: '#2d001f',
                            transform: 'scale(1.05)',
                            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.4)',
                        },
                    }}
                >
                    Ver Convocatoria
                </Button> */}
        {/* <Button
                    variant="contained"
                    onClick={handleParticipar}
                    sx={{
                        backgroundColor: '#D4A646',
                        backdropFilter: 'blur(10px)',
                        color: '#FFFFFF',
                        borderRadius: '8px',
                        px: { xs: '16px', sm: '20px' },
                        py: { xs: '10px', sm: '12px' },
                        fontSize: { xs: '14px', sm: '16px' },
                        fontWeight: 'bold',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            backgroundColor: '#C4962F',
                            transform: 'scale(1.05)',
                            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.4)',
                        },
                    }}
                >
                    Participar
                </Button> */}
      </Box>
    </Box>
  );
}
