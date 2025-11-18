import React, { useLayoutEffect, useRef, useState}  from "react";
import { NavItem, NavbarProps } from "../types";

export const Navbar: React.FC<NavbarProps> = ({
    items,
    activeId,
    onItemClick,
    className,
    orientation = 'horizontal'
}) => {
    const navRef = useRef<HTMLElement>(null);
    const [indicator, setIndicator] = useState({ left: 0, width: 0 , top: 0, height: 0});
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

    useLayoutEffect(() => {
        if (!navRef.current || !activeId) return;

        const activeElement = navRef.current.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
        if(!activeElement) return;

        const navRect = navRef.current.getBoundingClientRect();
        const activeRect = activeElement.getBoundingClientRect();

        if(orientation === 'horizontal') {
            setIndicator({
                left: activeRect.left - navRect.left,
                width: activeRect.width,
                top: 0,
                height: 0
            });
        } else {
            setIndicator({
                left: 0,
                width: 0,
                top: activeRect.top - navRect.top,
                height: activeRect.height
            });
        }
    }, [activeId, orientation]);

    const handleItemClick = (item: NavItem) => {
        if(item.children && item.children.length > 0) {
            setOpenSubmenu(openSubmenu === item.id ? null : item.id);
        } else {
            onItemClick?.(item);
            item.onClick?.();
        }
    }

    const renderNavItem = (item: NavItem, depth: number = 0) => {
        const hasChildren = item.children && item.children.length > 0;
        const isOpen = openSubmenu === item.id;
        const isActive = activeId === item.id;

        return (
            <div key={item.id} style={{ marginLeft: depth > 0 ? '1rem' : '0' }}>
                <button
                    data-nav-id={item.id}
                    onClick={() => handleItemClick(item)}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    style={{
                        padding: '0.75rem 1rem',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        textAlign: 'left',
                        color: isActive ? '#0066cc' : '#333',
                        fontWeight: isActive ? '600' : '400',
                        transition: 'color 0.2s'
                    }}
                >
                    <span>{item.label}</span>
                    {hasChildren && (
                        <span style={{ marginLeft: '0.5rem' }}>
                            {isOpen ? '▲' : '▼'}
                        </span>
                    )}
                </button>

                {hasChildren && isOpen && (
                    <div className="submenu" style={{ marginTop: '0.5rem' }}>
                        {item.children!.map((child) => renderNavItem(child, depth + 1))}
                    </div>
                )}
            </div>
        )
    }

  return (
    <nav
        ref={navRef}
        className={`react-smart-navbar ${orientation} ${className}`}
        style={{
            position: 'relative',
            display: 'flex',
            flexDirection: orientation === 'horizontal' ? 'row' : 'column'
        }}
      >

        {orientation === 'horizontal' && activeId && (
        <div
          className="nav-indicator"
          style={{
            position: 'absolute',
            bottom: 0,
            left: indicator.left,
            width: indicator.width,
            height: '3px',
            background: '#0066cc',
            transition: 'all 0.3s ease',
            borderRadius: '3px 3px 0 0'
          }}
        />
        )}

          {orientation === 'vertical' && activeId && (
            <div
            className="nav-indicator"
            style={{
                position: 'absolute',
                left: 0,
                top: indicator.top,
                width: '3px',
                height: indicator.height,
                background: '#0066cc',
                transition: 'all 0.3s ease',
                borderRadius: '0 3px 3px 0'
            }}
            />
      )}
   
      <div style={{ display: 'flex', flexDirection: orientation === 'horizontal' ? 'row' : 'column' }}>
        {items.map(item => renderNavItem(item))}
      </div>
    </nav>
  );
};