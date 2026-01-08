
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
  isMobileOpen: boolean;
  isCollapsible: boolean;
  toggleCollapse: () => void;
  toggleMobile: () => void;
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
  collapsible = true,
}: {
  children: React.ReactNode;
  defaultCollapsed?: boolean;
  collapsible?: boolean;
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => !prev);
  };

  const toggleMobile = () => {
    setIsMobileOpen((prev) => !prev);
  }

  return (
    <SidebarContext.Provider
      value={{
        isCollapsed,
        isMobileOpen,
        isCollapsible: !!collapsible,
        toggleCollapse,
        toggleMobile,
      }}
    >
      {children}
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
  const { isCollapsed, isMobileOpen, toggleMobile } = useSidebar();
  return (
    <>
      <aside
        ref={ref}
        className={cn(
          'fixed inset-y-0 left-0 z-20 flex h-full flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out md:flex',
          variant === 'inset' && 'md:my-4 md:ml-4 md:rounded-lg',
          isCollapsed ? 'md:w-16' : 'md:w-64',
          isMobileOpen ? 'w-64 flex' : 'w-0 hidden',
          className
        )}
        {...props}
      />
      {isMobileOpen && <div className="fixed inset-0 z-10 bg-black/50 md:hidden" onClick={toggleMobile}></div>}
    </>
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
                'w-full justify-center gap-2',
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
      {label}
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
  const { toggleMobile } = useSidebar();
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      onClick={toggleMobile}
      className="md:hidden"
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
      <div className="hidden md:block">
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
      </div>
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
      <div className={cn('flex-1 transition-all duration-300 ease-in-out', isCollapsed ? 'md:ml-16' : 'md:ml-64')}>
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
