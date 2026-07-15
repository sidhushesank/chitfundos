"use client";

import { useState, Fragment } from "react";
import {
  Home,
  Users,
  Wallet,
  Gavel,
  BarChart,
  Settings,
  LogOut,
  Menu,
  ChevronRight,
  Sun,
  Moon,
  Users2,
  Calendar,
  CreditCard,
  Receipt,
  BarChart2,
  Shield,
  MessageSquare,
  HelpCircle,
  Bot,
  FileText,
  ChevronLeft,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

type MenuItem = {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  children?: MenuItem[];
  badgeKey?: keyof SidebarCounters;
};

type SidebarCounters = {
  pendingRequests?: number;
  unreadNotifications?: number;
  alerts?: number;
  newTickets?: number;
};

const MENU_TREE: MenuItem[] = [
  { label: "Dashboard", href: "/", icon: Home },
  {
    label: "Groups",
    icon: Users,
    children: [
      { label: "All Groups", href: "/groups", icon: Users2 },
      { label: "Create Group", href: "/groups/create", icon: Calendar },
      { label: "Join Requests", href: "/groups/requests", icon: MessageSquare, badgeKey: "pendingRequests" },
    ],
  },
  {
    label: "Finance",
    icon: Wallet,
    children: [
      { label: "Invoices", href: "/finance/invoices", icon: CreditCard },
      { label: "Expenses", href: "/finance/expenses", icon: Receipt },
      { label: "Payments", href: "/finance/payments", icon: Wallet, badgeKey: "unreadNotifications" },
    ],
  },
  { label: "Bidding", href: "/bidding", icon: Gavel },
  {
    label: "Reports",
    icon: BarChart2,
    children: [
      { label: "Monthly", href: "/reports/monthly", icon: BarChart },
      { label: "Quarterly", href: "/reports/quarterly", icon: BarChart },
      { label: "Yearly", href: "/reports/yearly", icon: BarChart },
    ],
  },
  {
    label: "Admin",
    icon: Shield,
    children: [
      { label: "Users", href: "/admin/users", icon: Users2 },
      { label: "Roles", href: "/admin/roles", icon: Users },
      { label: "System Settings", href: "/admin/settings", icon: Settings },
    ],
  },
  {
    label: "Help",
    icon: HelpCircle,
    children: [
      { label: "Documentation", href: "/help/docs", icon: FileText },
      { label: "Support", href: "/help/support", icon: MessageSquare },
      { label: "AI Assistant", href: "/help/assistant", icon: Bot, badgeKey: "newTickets" },
    ],
  },
];

export default function Sidebar({
  role = "ORGANIZER",
  counters = {
    pendingRequests: 2,
    unreadNotifications: 4,
    alerts: 1,
    newTickets: 3,
  },
}: {
  role?: string;
  counters?: SidebarCounters;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const isActive = (href?: string) => {
    if (!href) return false;
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  const toggleSection = (label: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  const handleLogout = () => {
    router.push("/login");
  };

  const MobileDrawer = (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 sm:hidden"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className="relative w-64 h-full bg-[#0f172a] flex flex-col"
          >
            <SidebarContent
              role={role}
              counters={counters}
              isActive={isActive}
              openSections={openSections}
              toggleSection={toggleSection}
              toggleTheme={toggleTheme}
              handleLogout={handleLogout}
              collapsed={false}
            />
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        className="fixed top-4 left-4 z-40 sm:hidden bg-white border border-slate-200 rounded-lg p-2 shadow-sm"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={20} className="text-slate-600" />
      </button>

      {MobileDrawer}

      <aside
        className={`
          hidden sm:flex h-screen flex-col bg-[#0f172a] border-r border-slate-800
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-[72px]" : "w-64"}
        `}
      >
        <SidebarContent
          role={role}
          counters={counters}
          isActive={isActive}
          openSections={openSections}
          toggleSection={toggleSection}
          toggleTheme={toggleTheme}
          handleLogout={handleLogout}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />
      </aside>
    </>
  );
}

type SidebarContentProps = {
  role: string;
  counters: SidebarCounters;
  isActive: (href?: string) => boolean;
  openSections: Record<string, boolean>;
  toggleSection: (label: string) => void;
  toggleTheme: () => void;
  handleLogout: () => void;
  collapsed: boolean;
  onToggleCollapse?: () => void;
};

function SidebarContent({
  role,
  counters,
  isActive,
  openSections,
  toggleSection,
  toggleTheme,
  handleLogout,
  collapsed,
  onToggleCollapse,
}: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-800">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CF</span>
            </div>
            <span className="text-white font-semibold text-lg">ChitFundOS</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/" className="mx-auto">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CF</span>
            </div>
          </Link>
        )}
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden sm:flex p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {MENU_TREE.map((item) => {
          const hasChildren = !!item.children?.length;
          const active = isActive(item.href);
          const opened = openSections[item.label];
          const badgeVal = item.badgeKey ? counters[item.badgeKey] : undefined;
          const showBadge = typeof badgeVal === "number" && badgeVal > 0;

          return (
            <Fragment key={item.label}>
              <div
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer
                  transition-colors duration-150
                  ${active ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}
                  ${collapsed ? "justify-center" : ""}
                `}
                onClick={() => (hasChildren ? toggleSection(item.label) : null)}
              >
                {item.icon && (
                  <item.icon size={20} className="flex-shrink-0" />
                )}

                {!collapsed && (
                  <>
                    {item.href && !hasChildren ? (
                      <Link href={item.href} prefetch={false} className="flex-1">
                        <span className="font-medium text-sm">{item.label}</span>
                      </Link>
                    ) : (
                      <span className="flex-1 font-medium text-sm">{item.label}</span>
                    )}

                    {showBadge && (
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-medium bg-red-500 text-white rounded-full">
                        {badgeVal}
                      </span>
                    )}

                    {hasChildren && (
                      <motion.div
                        animate={{ rotate: opened ? 90 : 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <ChevronRight size={16} />
                      </motion.div>
                    )}
                  </>
                )}
              </div>

              {hasChildren && !collapsed && (
                <div
                  className="overflow-hidden transition-all duration-200 ease-in-out"
                  style={{ maxHeight: opened ? "300px" : "0px", opacity: opened ? 1 : 0 }}
                >
                  <div className="ml-4 mt-1 space-y-0.5 border-l border-slate-700 pl-3">
                    {item.children!.map((sub) => {
                      const subActive = isActive(sub.href);
                      const subBadge = sub.badgeKey ? counters[sub.badgeKey] : undefined;
                      const showSubBadge = typeof subBadge === "number" && subBadge > 0;

                      return (
                        <Link
                          key={sub.label}
                          href={sub.href!}
                          prefetch={false}
                          className={`
                            flex items-center gap-2 px-3 py-2 rounded-md text-sm
                            transition-colors
                            ${subActive ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/50"}
                          `}
                        >
                          {sub.icon && <sub.icon size={16} className="flex-shrink-0" />}
                          <span className="flex-1">{sub.label}</span>
                          {showSubBadge && (
                            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-medium bg-red-500 text-white rounded-full">
                              {subBadge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </Fragment>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-slate-800 p-3 space-y-2">
        <button
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <Sun size={18} className="dark:hidden" />
          <Moon size={18} className="hidden dark:inline-block" />
          {!collapsed && <span className="text-sm font-medium">Toggle Theme</span>}
        </button>

        <div className={`flex items-center gap-3 p-3 bg-slate-800 rounded-lg ${collapsed ? "justify-center" : ""}`}>
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
            <span className="text-white text-sm font-medium">S</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Sheshank</p>
              <span className="text-xs text-slate-400">{role}</span>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
