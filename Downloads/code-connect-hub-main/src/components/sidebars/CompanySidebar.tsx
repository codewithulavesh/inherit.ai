import {
  LayoutDashboard, PlusCircle, FileText, UserCheck, FolderOpen,
  Code2, ListTodo, DollarSign, Star, Settings, Eye
} from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar
} from '@/components/ui/sidebar';

const items = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Post Project', url: '/dashboard/post-project', icon: PlusCircle },
  { title: 'View Bids', url: '/dashboard/bids', icon: FileText },
  { title: 'Select Leader', url: '/dashboard/select-leader', icon: UserCheck },
  { title: 'Active Projects', url: '/dashboard/projects', icon: FolderOpen },
  { title: 'Workspace Viewer', url: '/dashboard/workspace', icon: Eye },
  { title: 'Milestones', url: '/dashboard/milestones', icon: ListTodo },
  { title: 'Payments', url: '/dashboard/payments', icon: DollarSign },
  { title: 'Reviews', url: '/dashboard/reviews', icon: Star },
  { title: 'Settings', url: '/dashboard/settings', icon: Settings },
];

export default function CompanySidebar() {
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
