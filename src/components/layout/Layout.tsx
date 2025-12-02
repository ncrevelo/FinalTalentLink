import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#fff_0%,_#f1e6ff_45%,_#ede2ff_70%,_#fdfcff_100%)]">
      <main className="max-w-7xl mx-auto py-10 sm:px-6 lg:px-8 px-4">
        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          {children}
        </div>
      </main>
    </div>
  );
};

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, actions }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-purple-900">{title}</h1>
          {subtitle && (
            <p className="mt-1 text-sm text-purple-600">{subtitle}</p>
          )}
        </div>
        {actions && (
          <div className="flex space-x-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};
