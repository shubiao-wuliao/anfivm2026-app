import Prensa from "../2026/Prensa";
import VillaMaria from "../pages/villamaria/VillaMaria";
import Home from "../2026/Home";
import Recorrido from "../2026/Recorrido";
import CertamenValores from "../2026/CertamenValores";
import RecorridoDinamico from "../2026/RecorridoDinamico";

const routes = [
  { path: "/", element: <Home />, title: "Festival de peñas", sidebar: true },

  // El componente RecorridoDinamico lee config.json y decide qué mostrar
  {
    path: "/recorrido",
    element: <RecorridoDinamico />,
    title: "Recorrido",
    sidebar: true,
  },

  {
    path: "/recorrido-mapa",
    element: <Recorrido />,
    title: "Recorrido Mapa",
    sidebar: false,
  },
  {
    path: "/villa-maria",
    element: <VillaMaria />,
    title: "Villa María",
    sidebar: true,
  },
  {
    path: "/nuevos-valores",
    element: <CertamenValores />,
    title: "Certamen Nuevos valores",
    sidebar: true,
  },
  { path: "/prensa", element: <Prensa />, title: "Prensa", sidebar: true },
];

export default routes;
