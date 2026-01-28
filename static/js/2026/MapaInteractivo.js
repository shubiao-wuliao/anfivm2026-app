import { useState, useRef, useEffect } from "react";
import { Box, IconButton } from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export default function MapaInteractivo({ imageUrl = "/image.png" }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  const MIN_SCALE = 1;
  const MAX_SCALE = 4;
  const ZOOM_STEP = 0.3;

  // Función para hacer zoom in
  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + ZOOM_STEP, MAX_SCALE));
  };

  // Función para hacer zoom out
  const handleZoomOut = () => {
    setScale((prev) => {
      const newScale = Math.max(prev - ZOOM_STEP, MIN_SCALE);
      // Si volvemos a escala 1, resetear posición
      if (newScale === MIN_SCALE) {
        setPosition({ x: 0, y: 0 });
      }
      return newScale;
    });
  };

  // Función para resetear vista
  const handleReset = () => {
    setScale(MIN_SCALE);
    setPosition({ x: 0, y: 0 });
  };

  // Manejo de inicio de arrastre
  const handleMouseDown = (e) => {
    if (scale > MIN_SCALE) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleTouchStart = (e) => {
    if (scale > MIN_SCALE && e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    }
  };

  // Manejo de movimiento durante arrastre
  const handleMouseMove = (e) => {
    if (isDragging && scale > MIN_SCALE) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;

      // Limitar el movimiento para no salirse demasiado
      const maxOffset = (scale - 1) * 300;
      setPosition({
        x: Math.max(Math.min(newX, maxOffset), -maxOffset),
        y: Math.max(Math.min(newY, maxOffset), -maxOffset),
      });
    }
  };

  const handleTouchMove = (e) => {
    if (isDragging && scale > MIN_SCALE && e.touches.length === 1) {
      const newX = e.touches[0].clientX - dragStart.x;
      const newY = e.touches[0].clientY - dragStart.y;

      const maxOffset = (scale - 1) * 300;
      setPosition({
        x: Math.max(Math.min(newX, maxOffset), -maxOffset),
        y: Math.max(Math.min(newY, maxOffset), -maxOffset),
      });
    }
  };

  // Manejo de fin de arrastre
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Zoom con rueda del mouse - PREVIENE EL SCROLL DE LA PÁGINA
  const handleWheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  // Agregar listeners globales para arrastre
  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, dragStart, position, scale]);

  // Registrar evento wheel con passive: false para poder prevenir el scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Agregar listener con { passive: false } para que preventDefault funcione
    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, [scale]); // Dependencia de scale para que handleWheel tenga el valor actualizado

  return (
    <Box
      ref={containerRef}
      sx={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#220015",
        cursor:
          scale > MIN_SCALE ? (isDragging ? "grabbing" : "grab") : "default",
        userSelect: "none",
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* Imagen del mapa */}
      <Box
        ref={imageRef}
        component="img"
        src={imageUrl}
        alt="Mapa del recorrido"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          transform: `scale(${scale}) translate(${position.x / scale}px, ${
            position.y / scale
          }px)`,
          transition: isDragging ? "none" : "transform 0.3s ease-out",
          pointerEvents: "none",
        }}
      />

      {/* Controles de zoom */}
      <Box
        sx={{
          position: "absolute",
          bottom: { xs: "20px", sm: "30px" },
          left: { xs: "20px", sm: "30px" },
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          zIndex: 100,
        }}
      >
        <IconButton
          onClick={handleZoomIn}
          disabled={scale >= MAX_SCALE}
          sx={{
            backgroundColor: "rgba(34, 0, 21, 0.9)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            width: { xs: "40px", sm: "48px" },
            height: { xs: "40px", sm: "48px" },
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "rgba(45, 0, 31, 0.95)",
              transform: "scale(1.1)",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.4)",
            },
            "&:disabled": {
              backgroundColor: "rgba(34, 0, 21, 0.5)",
              color: "rgba(255, 255, 255, 0.3)",
            },
          }}
        >
          <ZoomInIcon />
        </IconButton>

        <IconButton
          onClick={handleZoomOut}
          disabled={scale <= MIN_SCALE}
          sx={{
            backgroundColor: "rgba(34, 0, 21, 0.9)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            width: { xs: "40px", sm: "48px" },
            height: { xs: "40px", sm: "48px" },
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "rgba(45, 0, 31, 0.95)",
              transform: "scale(1.1)",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.4)",
            },
            "&:disabled": {
              backgroundColor: "rgba(34, 0, 21, 0.5)",
              color: "rgba(255, 255, 255, 0.3)",
            },
          }}
        >
          <ZoomOutIcon />
        </IconButton>

        <IconButton
          onClick={handleReset}
          disabled={scale === MIN_SCALE && position.x === 0 && position.y === 0}
          sx={{
            backgroundColor: "rgba(212, 166, 70, 0.9)",
            backdropFilter: "blur(10px)",
            color: "#FFFFFF",
            width: { xs: "40px", sm: "48px" },
            height: { xs: "40px", sm: "48px" },
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "rgba(196, 150, 47, 0.95)",
              transform: "scale(1.1)",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.4)",
            },
            "&:disabled": {
              backgroundColor: "rgba(212, 166, 70, 0.5)",
              color: "rgba(255, 255, 255, 0.3)",
            },
          }}
        >
          <RestartAltIcon />
        </IconButton>
      </Box>

      {/* Indicador de zoom */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: "20px", sm: "30px" },
          left: { xs: "20px", sm: "30px" },
          backgroundColor: "rgba(34, 0, 21, 0.9)",
          backdropFilter: "blur(10px)",
          color: "#FFFFFF",
          padding: "8px 16px",
          borderRadius: "8px",
          fontSize: { xs: "14px", sm: "16px" },
          fontWeight: "bold",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
          zIndex: 100,
        }}
      >
        Zoom: {Math.round(scale * 100)}%
      </Box>
    </Box>
  );
}
