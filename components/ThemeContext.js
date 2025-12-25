"use client"
import { createContext,useState,useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({children})=>{
const [theme,setTheme] = useState("dark");
const [type,setType] = useState(null);

  useEffect(()=>{
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
  document.documentElement.setAttribute("data-theme", savedTheme);
  },[]);

const toggleTheme = ()=>{
  const newTheme = theme === "light" ? "dark" : "light";
  setTheme(newTheme);
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  document.documentElement.setAttribute("data-theme", newTheme);
}

const resetType = ()=>{
  setType(localStorage.getItem('auth'));
}


return (
  <ThemeContext.Provider value={{theme,toggleTheme}}>
    {children}
  </ThemeContext.Provider>
)
}