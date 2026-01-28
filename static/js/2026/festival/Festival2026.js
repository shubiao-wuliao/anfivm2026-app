import React, { useState, useCallback } from "react";
import { Box, Button, useMediaQuery, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { artistasData } from "./loadArtistasData";
import Artista2026 from "./Artista2026";
import financiacionImg from "./assets/financiacion.jpeg";
import preciosImg from "./assets/precios.jpeg";
import ptsVentaImg from "./assets/pts_venta.jpg";

const Festival2026 = () => {
  const [diaSeleccionadoKey, setDiaSeleccionadoKey] = useState(
    () => artistasData[0]?.diaKey || null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [imagenModal, setImagenModal] = useState(null);
  const isMobile = useMediaQuery("(max-width: 600px)");

  // Memoizar el handler de cambio de día
  const handleDiaChange = useCallback((diaKey) => {
    setDiaSeleccionadoKey(diaKey);
  }, []);

  // Handler para abrir modal con imagen
  const handleOpenModal = useCallback((imagen) => {
    setImagenModal(imagen);
    setModalOpen(true);
  }, []);

  // Handler para cerrar modal
  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setImagenModal(null);
  }, []);

  if (!artistasData || artistasData.length === 0) {
    return (
      <Box
        sx={{
          width: "100%",
          p: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p style={{ color: "#fff" }}>No hay artistas disponibles</p>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        p: "10px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      {/* Botones de selección de día */}
      <Box
        sx={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        {artistasData.map((dia) => {
          const isSelected = diaSeleccionadoKey === dia.diaKey;
          return (
            <Button
              key={dia.diaKey}
              variant="contained"
              sx={{
                backgroundColor: isSelected
                  ? "#D4A646"
                  : "rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                color: "#FFFFFF",
                borderRadius: "8px",
                height: "50px",
                flexGrow: 1,
                fontWeight: "bold",
                minWidth: "100px",
                transition: "background-color 0.2s ease",
                "&:hover": {
                  backgroundColor: isSelected
                    ? "#D4A646"
                    : "rgba(255,255,255,0.2)",
                },
              }}
              onClick={() => handleDiaChange(dia.diaKey)}
            >
              {isMobile
                ? dia.dia.split(" ")[0].slice(0, 3) +
                  "\n" +
                  dia.dia.split(" ")[1]
                : dia.dia}
            </Button>
          );
        })}
      </Box>

      {/* Lista de Artistas - TODOS se montan, solo se ocultan con display:none */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          pt: "20px",
          pb: "20px",
          position: "relative",
          minHeight: "400px",
        }}
      >
        {artistasData.map((dia) => {
          const isVisible = diaSeleccionadoKey === dia.diaKey;
          return (
            <Box
              key={dia.diaKey}
              sx={{
                display: isVisible ? "flex" : "none",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "flex-start",
                boxSizing: "border-box",
                py: "20px",
                width: "100%",
                px: { xs: "10px", md: "40px", lg: "60px" },
                gap: { xs: "20px", sm: "30px", md: "40px", lg: "50px" },
                rowGap: { xs: "30px", sm: "40px", md: "50px" },
                opacity: isVisible ? 1 : 0,
                transition: "opacity 0.3s ease-in-out",
              }}
            >
              {dia.artistas.map((artista) => (
                <Artista2026 key={artista.id} artista={artista} />
              ))}
            </Box>
          );
        })}

        {/* Botón de comprar entradas */}
        {/* <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    mt: '30px',
                }}>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            px: '20px',
                            py: '10px',
                            fontSize: '20px',
                            fontWeight: 'bold',
                            backdropFilter: 'blur(10px)',
                            "&:hover": {
                                backgroundColor: '#D4A646',
                            }
                        }}
                        onClick={() => window.location.assign("https://www.edenentradas.ar/event/festival-internacional-de-peas-villa-maria")}
                    >
                        Comprar entradas
                    </Button>
                </Box> */}
      </Box>

      {/* Video de 100 de ancho con alto automatico del vivo de youtebe https://www.youtube.com/live/eAOugfOm5P8?si=dh0jCbKY46jq6ddM */}
      <Box
        sx={{
          width: "100%",
          height: window.innerHeight - 90,
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          mt: "20px",
          mb: "20px",
        }}
      >
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/8NAI242M_DU?si=aHTL7hO2-3I9RVB7"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={{ border: 0 }}
        ></iframe>
      </Box>

      {/* Botones de información */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
          mt: "20px",
          mb: "20px",
          px: "20px",
        }}
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            borderRadius: "8px",
            px: "20px",
            py: "10px",
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: "bold",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#D4A646",
              transform: "scale(1.05)",
            },
          }}
          onClick={() =>
            window.open(
              "https://www.edenentradas.ar/event/festival-internacional-de-penas-2026---web-home",
              "_blank"
            )
          }
        >
          Entradas
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            borderRadius: "8px",
            px: "20px",
            py: "10px",
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: "bold",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#D4A646",
              transform: "scale(1.05)",
            },
          }}
          onClick={() => handleOpenModal(financiacionImg)}
        >
          Financiación
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            borderRadius: "8px",
            px: "20px",
            py: "10px",
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: "bold",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#D4A646",
              transform: "scale(1.05)",
            },
          }}
          onClick={() => handleOpenModal(preciosImg)}
        >
          Precios
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            borderRadius: "8px",
            px: "20px",
            py: "10px",
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: "bold",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#D4A646",
              transform: "scale(1.05)",
            },
          }}
          onClick={() => handleOpenModal(ptsVentaImg)}
        >
          Puntos de Venta
        </Button>
      </Box>

      {/* Modal para mostrar imagen */}
      <Modal
        open={modalOpen}
        onClose={handleCloseModal}
        aria-labelledby="modal-imagen"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 99999,
        }}
      >
        <Box
          sx={{
            position: "relative",
            maxWidth: "90vw",
            maxHeight: "90vh",
            backgroundColor: "transparent",
            p: 2,
            outline: "none",
          }}
        >
          <IconButton
            onClick={handleCloseModal}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              color: "#FFFFFF",
              backgroundColor: "#D4A646",
              zIndex: 100000,
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
              "&:hover": {
                backgroundColor: "#C4962F",
                transform: "scale(1.1)",
              },
              transition: "all 0.2s ease",
            }}
          >
            <CloseIcon />
          </IconButton>
          {imagenModal && (
            <img
              src={imagenModal}
              alt="Información"
              style={{
                maxWidth: "100%",
                maxHeight: "90vh",
                display: "block",
                borderRadius: "8px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
              }}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Festival2026;
