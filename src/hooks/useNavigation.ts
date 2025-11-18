import { useState, useCallback } from "react";
import { NavItem } from "../types";

export const useNavigation = (initialActiveId?: string) => {
    const [activeId, setActiveId] = useState<string | undefined>(initialActiveId);

    const handleNavigation = useCallback((item: NavItem) => {
        setActiveId(item.id);

        if(item.href) {
            // For Next.js, users would use their own router
            // This is just a fallback
            window.history.pushState({}, '', item.href);
        }

    },[]);

    return {
        activeId,
        setActiveId,
        handleNavigation
    }
}