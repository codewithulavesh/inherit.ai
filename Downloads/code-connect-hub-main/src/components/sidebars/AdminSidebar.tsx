import {
  LayoutDashboard, Users, Building2, FolderOpen, Code2, FileText,
  AlertTriangle, DollarSign, BarChart3, Settings, Eye
} from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar
} from '@/components/ui/sidebar';

const items = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'User Management', url: '/dashboard/users', icon: Users },
  { title: 'Companies', url: '/dashboard/companies', icon: Building2 },
  { title: 'Projects', url: '/dashboard/projects', icon: FolderOpen },
  { title: 'Workspace Monitor', url: '/dashboard/workspace', icon: Eye },
  { title: 'Bids Control', url: '/dashboard/bids', icon: FileText },
  { title: 'Disputes', url: '/dashboard/disputes', icon: AlertTriangle },
  { title: 'Payments', url: '/dashboard/payments', icon: DollarSign },
  { title: 'Analytics', url: '/dashboard/analytics', icon: BarChart3 },
  { title: 'Settings', url: '/dashboard/settings', icon: Settings },
];

export default function AdminSidebar() {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Code2 className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && <span className="text-sm font-bold text-sidebar-foreground">TechIntern</span>}
        </div>
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Admin</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end={item.url === '/dashboard'} className="hover:bg-sidebar-accent" activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
