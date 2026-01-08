
'use client';

import * as React from 'react';
import {
  ChevronsLeft,
  ChevronsRight,
  MoreVertical,
  Menu,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type SidebarContextProps = {
  isCollapsed: boolean;
  isCollapsible: boolean;
  isResizing: boolean;
  toggleCollapse: () => void;
  startResize: (e: React.PointerEvent<HTMLButtonElement>) => void;
};

const SidebarContext = React.createContext<SidebarContextProps | undefined>(
  undefined
);

const useSidebar = () => {
  const context = React.useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

const SidebarProvider = ({
  children,
  defaultCollapsed = false,
  collapsible = 'icon',
}: {
  children: React.ReactNode;
  defaultCollapsed?: boolean;
  collapsible?: 'icon' | 'button' | false;
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);
  const [isResizing, setIsResizing] = React.useState(false);
  const sidebarRef = React.useRef<HTMLDivElement>(null);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => !prev);
  };

  const startResize = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsResizing(true);
    document.documentElement.style.cursor = 'col-resize';
  };

  const stopResize = React.useCallback(() => {
    setIsResizing(false);
    document.documentElement.style.cursor = '';
  }, []);

  const onResize = React.useCallback(
    (e: PointerEvent) => {
      if (isResizing && sidebarRef.current) {
        const sidebar = sidebarRef.current;
        const newWidth = e.clientX - sidebar.getBoundingClientRect().left;
        sidebar.style.width = `${newWidth}px`;
      }
    },
    [isResizing]
  );

  React.useEffect(() => {
    if (isResizing) {
      window.addEventListener('pointermove', onResize);
      window.addEventListener('pointerup', stopResize);
    }
    return () => {
      window.removeEventListener('pointermove', onResize);
      window.removeEventListener('pointerup', stopResize);
    };
  }, [isResizing, onResize, stopResize]);

  return (
    <SidebarContext.Provider
      value={{
        isCollapsed,
        isCollapsible: !!collapsible,
        isResizing,
        toggleCollapse,
        startResize,
      }}
    >
      <div
        ref={sidebarRef}
        className={cn(
          'relative transition-all duration-300 ease-in-out',
          isResizing && 'transition-none',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
};

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'default' | 'inset';
    collapsible?: 'icon' | 'button' | false;
  }
>(({ className, variant = 'default', ...props }, ref) => {
  const { isCollapsed } = useSidebar();
  return (
    <aside
      ref={ref}
      className={cn(
        'fixed inset-y-0 left-0 z-20 flex h-full flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out',
        variant === 'inset' && 'ml-4 my-4 rounded-lg',
        isCollapsed ? 'w-16' : 'w-64',
        className
      )}
      {...props}
    />
  );
});
Sidebar.displayName = 'Sidebar';

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isCollapsed, isCollapsible } = useSidebar();
  return (
    <div
      ref={ref}
      className={cn(
        'flex items-center',
        isCollapsible && !isCollapsed ? 'justify-between' : 'justify-center',
        'p-2 h-16 border-b border-sidebar-border',
        className
      )}
      {...props}
    />
  );
});
SidebarHeader.displayName = 'SidebarHeader';

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex-1 overflow-y-auto overflow-x-hidden', className)}
    {...props}
  />
));
SidebarContent.displayName = 'SidebarContent';

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'p-2 h-16 border-t border-sidebar-border',
      className
    )}
    {...props}
  />
));
SidebarFooter.displayName = 'SidebarFooter';

const SidebarMenu = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1 p-2', className)} {...props} />
));
SidebarMenu.displayName = 'SidebarMenu';

const SidebarMenuItem = Collapsible;
SidebarMenuItem.displayName = 'SidebarMenuItem';

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button> & { isActive?: boolean; tooltip: string }
>(({ className, isActive, tooltip, children, ...props }, ref) => {
  const { isCollapsed } = useSidebar();
  const childArray = React.Children.toArray(children);
  const icon = childArray[0];
  const label = childArray.slice(1);

  if (isCollapsed) {
    return (
      <TooltipProvider>
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <Button
              ref={ref}
              variant={isActive ? 'primary' : 'ghost'}
              size="icon"
              className={cn(
                'w-full justify-start gap-2',
                !isActive && 'text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent',
                isActive && 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90',
                className
              )}
              {...props}
            >
              {icon}
              <span className="sr-only">{tooltip}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">{tooltip}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <Button
      ref={ref}
      variant={isActive ? 'primary' : 'ghost'}
      className={cn(
        'w-full justify-start gap-2',
        !isActive && 'text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent',
        isActive && 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90',
        className
      )}
      {...props}
    >
      {icon}
      {!isCollapsed && label}
    </Button>
  );
});
SidebarMenuButton.displayName = 'SidebarMenuButton';

const SidebarSubmenu = CollapsibleContent;
SidebarSubmenu.displayName = 'SidebarSubmenu';

const SidebarSubmenuTrigger = CollapsibleTrigger;
SidebarSubmenuTrigger.displayName = 'SidebarSubmenuTrigger';

const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>((props, ref) => {
  const { toggleCollapse } = useSidebar();
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      onClick={toggleCollapse}
      {...props}
    >
      <Menu />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
});
SidebarTrigger.displayName = 'SidebarTrigger';

const SidebarCollapseButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>((props, ref) => {
    const { isCollapsed, toggleCollapse } = useSidebar();
    return (
        <Button
        ref={ref}
        variant="ghost"
        size="icon"
        onClick={toggleCollapse}
        {...props}
        >
        {isCollapsed ? <ChevronsRight /> : <ChevronsLeft />}
        <span className="sr-only">Toggle Collapse</span>
        </Button>
    );
});
SidebarCollapseButton.displayName = 'SidebarCollapseButton';

const SidebarInset = ({
    children,
  }: {
    children: React.ReactNode;
  }) => {
    const { isCollapsed } = useSidebar();
    return (
      <div className={cn('transition-all duration-300 ease-in-out', isCollapsed ? 'md:pl-16' : 'md:pl-64')}>
        {children}
      </div>
    );
  };
  

export {
  SidebarProvider,
  useSidebar,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSubmenu,
  SidebarSubmenuTrigger,
  SidebarTrigger,
  SidebarCollapseButton,
  SidebarInset,
};
