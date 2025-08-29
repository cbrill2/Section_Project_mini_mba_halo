import { ReactNode } from "react";
import TopNavigation from "./TopNavigation";

interface LayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function Layout({ children, title, subtitle }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <div className="flex flex-col">
        {/* Page Header */}
        <div className="bg-white border-b border-border px-6 py-6">
          <div className="w-full mx-auto">
            <h1 className="text-3xl font-bold text-primary">{title}</h1>
            <p className="text-muted-foreground mt-1">{subtitle}</p>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
