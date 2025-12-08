import { useState } from "react";


export default function BotaoMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sideBar, setSideBar] = useState(false);

  function OpenMenu() {
    setMenuOpen(true);
  }

  function CloseMenu() {
    setMenuOpen(false);
  }

  function OpenSideBar() {
    setSideBar(true)
  }

  function CloseSideBar() {
    setSideBar(false);
  }

  return{
    menuOpen, CloseMenu, OpenMenu,
    sideBar, CloseSideBar, OpenSideBar
  }
}