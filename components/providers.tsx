'use client';
import { createContext, useContext, useEffect, useState } from 'react';
type Theme='light'|'dark';
const ThemeContext=createContext<{theme:Theme;toggle:()=>void}>({theme:'light',toggle:()=>{}});
export function ThemeProvider({children}:{children:React.ReactNode}){const [theme,setTheme]=useState<Theme>('light');
 useEffect(()=>{const root=document.documentElement;const stored=localStorage.getItem('zimflix-theme') as Theme|null;const media=window.matchMedia('(prefers-color-scheme: dark)');const apply=(t:Theme)=>{setTheme(t);root.dataset.theme=t;root.style.colorScheme=t};apply(stored==='light'||stored==='dark'?stored:(media.matches?'dark':'light'));if(!stored){const listener=(e:MediaQueryListEvent)=>apply(e.matches?'dark':'light');media.addEventListener('change',listener);return()=>media.removeEventListener('change',listener)}},[]);
 const toggle=()=>setTheme(current=>{const next=current==='dark'?'light':'dark';localStorage.setItem('zimflix-theme',next);document.documentElement.dataset.theme=next;document.documentElement.style.colorScheme=next;return next});
 return <ThemeContext.Provider value={{theme,toggle}}>{children}</ThemeContext.Provider>}
export const useTheme=()=>useContext(ThemeContext);
