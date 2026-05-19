import React from 'react'
import {useTheme} from './theme/useTheme'
import Navbar from "./components/Navbar"
import { Sidebar } from './components/Sidebar';
import { Dropdown } from './components/ui/dropdown';
import FooterBar from "./components/FooterBar";

const App = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <Navbar />
      {/* <Dropdown /> - Dropped because it's rendered inside Navbar */}
      <FooterBar />
    </div>
  )
}

export default App