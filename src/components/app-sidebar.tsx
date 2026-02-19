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
  FolderKanban,
  Camera,
  MessageSquare,
  Shield,
  Settings,
  LifeBuoy,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'My Recipes', icon: FolderKanban },
  { href: '/visual-studio', label: 'AI Recipe Studio', icon: Camera },
  { href: '/messages', label: 'Messages', icon: MessageSquare },
];

const adminMenuItems = [
    { href: '/admin', label: 'Admin', icon: Shield },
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
                <Camera className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-lg font-bold text-sidebar-foreground">TopDownAI</span>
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
                    <span>Support</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
        {!isCollapsed && (
          <div className="px-4 py-2 mt-2 text-[10px] text-muted-foreground/40 border-t border-sidebar-border text-center font-medium">
            &copy; {new Date().getFullYear()} Eve Count Singapore
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
