export interface NavItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  children?: NavItem[];
}

export interface NavbarProps {
  items: NavItem[];
  activeId?: string;
  onItemClick?: (item: NavItem) => void;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

