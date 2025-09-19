import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [activeItem, setActiveItem] = useState('/main-dashboard');

  const navigationItems = [
    { 
      label: 'Dashboard', 
      path: '/main-dashboard', 
      icon: 'LayoutDashboard',
      description: 'Overview and recent activity'
    },
    { 
      label: 'Document Viewer', 
      path: '/document-viewer', 
      icon: 'FileText',
      description: 'View and analyze documents'
    },
    { 
      label: 'Chat Interface', 
      path: '/real-time-chat-interface', 
      icon: 'MessageSquare',
      description: 'Real-time collaboration'
    },
    { 
      label: 'Upload Documents', 
      path: '/document-upload-modal', 
      icon: 'Upload',
      description: 'Add new documents'
    }
  ];

  const quickActions = [
    { label: 'Recent Documents', icon: 'Clock', count: 12 },
    { label: 'Pending Reviews', icon: 'AlertCircle', count: 3 },
    { label: 'AI Insights', icon: 'Brain', count: 8 }
  ];

  const handleNavigation = (path) => {
    setActiveItem(path);
    window.location.href = path;
  };

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    }
  };

  return (
    <aside className={`fixed left-0 top-16 bottom-0 z-90 bg-card border-r border-border transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    } lg:w-64 lg:translate-x-0 ${isCollapsed ? 'translate-x-0' : 'translate-x-0'}`}>
      <div className="flex flex-col h-full">
        {/* Toggle Button */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <h2 className="text-sm font-medium text-muted-foreground">Navigation</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggle}
            className="text-muted-foreground hover:text-foreground lg:hidden"
          >
            <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
          </Button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <div className="space-y-1">
            {navigationItems?.map((item) => (
              <div key={item?.path} className="relative group">
                <Button
                  variant={activeItem === item?.path ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => handleNavigation(item?.path)}
                  iconName={item?.icon}
                  iconPosition="left"
                  iconSize={16}
                  className={`w-full justify-start transition-spring hover-lift ${
                    activeItem === item?.path 
                      ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  } ${isCollapsed ? 'px-2' : ''}`}
                >
                  {!isCollapsed && item?.label}
                </Button>
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full top-0 ml-2 px-2 py-1 bg-popover border border-border rounded text-xs text-foreground opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-100">
                    {item?.label}
                    <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-popover border-l border-t border-border rotate-45"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Actions Section */}
          {!isCollapsed && (
            <div className="pt-6">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="space-y-1">
                {quickActions?.map((action) => (
                  <div
                    key={action?.label}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-spring group"
                  >
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={action?.icon} 
                        size={14} 
                        className="text-muted-foreground group-hover:text-foreground" 
                      />
                      <span className="text-xs text-muted-foreground group-hover:text-foreground">
                        {action?.label}
                      </span>
                    </div>
                    <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                      {action?.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Footer Section */}
        <div className="p-4 border-t border-border">
          {!isCollapsed ? (
            <div className="space-y-2">
              <div className="flex items-center space-x-2 p-2 bg-muted/30 rounded-lg">
                <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                  <Icon name="Zap" size={12} color="white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">AI Assistant</p>
                  <p className="text-xs text-success">Online</p>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                iconName="Settings"
                iconPosition="left"
                iconSize={14}
                className="w-full justify-start text-muted-foreground hover:text-foreground"
              >
                Settings
              </Button>
            </div>
          ) : (
            <div className="flex flex-col space-y-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-success hover:text-success hover:bg-success/10"
              >
                <Icon name="Zap" size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="Settings" size={16} />
              </Button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;