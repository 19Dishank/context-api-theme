import { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light')
    const toggle = () => {
        theme == "light" ? setTheme('dark') : setTheme('light');
    }

    return (
        <ThemeContext.Provider value={[theme, setTheme, toggle]}>
            {children}
        </ThemeContext.Provider>
    )

}