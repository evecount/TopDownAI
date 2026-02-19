'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarCollapseButton,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Database,
  ScanLine,
  MessageSquare,
  Shield,
  Settings,
  LifeBuoy,
  Cpu,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

const menuItems = [
  { href: '/dashboard', label: 'Enterprise Hub', icon: LayoutDashboard },
  { href: '/projects', label: 'Dataset Library', icon: Database },
  { href: '/visual-studio', label: 'Deployment Demo', icon: ScanLine },
  { href: '/messages', label: 'Analyst Support', icon: MessageSquare },
];

const adminMenuItems = [
    { href: '/admin', label: 'System Admin', icon: Shield },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { isCollapsed } = useSidebar();

  const isActive = (href: string) => {
    return pathname.startsWith(href);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2 flex-1">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Cpu className="w-5 h-5 text-primary-foreground" />
            </div>
            {!isCollapsed && <span className="font-headline text-lg font-bold text-sidebar-foreground">TopDownAI</span>}
        </div>
        <SidebarCollapseButton />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {[...menuItems, ...(user.role === 'admin' ? adminMenuItems : [])].map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Support">
                    <LifeBuoy />
                    <span>Technical Support</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>API Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
        {!isCollapsed && (
          <div className="px-4 py-2 mt-2 text-[9px] text-muted-foreground/40 border-t border-sidebar-border text-center font-bold uppercase tracking-widest">
            Eve Count Singapore
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
