import {
  LayoutDashboard, User, Search, FileText, Trophy, Users, ListTodo,
  Code2, Package, DollarSign, Star, BarChart3, Settings
} from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar
} from '@/components/ui/sidebar';

const items = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Profile', url: '/dashboard/profile', icon: User },
  { title: 'Browse Projects', url: '/dashboard/projects', icon: Search },
  { title: 'My Bids', url: '/dashboard/bids', icon: FileText },
  { title: 'Won Projects', url: '/dashboard/won-projects', icon: Trophy },
  { title: 'Team Management', url: '/dashboard/teams', icon: Users },
  { title: 'Tasks & Milestones', url: '/dashboard/milestones', icon: ListTodo },
  { title: 'Workspace', url: '/dashboard/workspace', icon: Code2 },
  { title: 'Deliverables', url: '/dashboard/deliverables', icon: Package },
  { title: 'Earnings', url: '/dashboard/earnings', icon: DollarSign },
  { title: 'Reviews', url: '/dashboard/reviews', icon: Star },
  { title: 'Analytics', url: '/dashboard/analytics', icon: BarChart3 },
  { title: 'Settings', url: '/dashboard/settings', icon: Settings },
];

export default function StudentSidebar() {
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
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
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
