import { createContext, useContext } from "react";
export const ScrollContext = createContext(undefined);
export const useScroll = () => {
    const context = useContext(ScrollContext);
    if (!context) {
        throw new Error('useScroll must be used within a ScrollProvider');
    }
    return context;
};
