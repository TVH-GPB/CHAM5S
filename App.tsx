
import React, { useState, useCallback } from 'react';
import { NavItem, Employee } from './types';
import { MOCK_EMPLOYEES } from './constants';
import Dashboard from './components/Dashboard';
import { EmployeeManagement } from './components/EmployeeManagement';
import DocumentsPage from './components/DocumentsPage';
import ReportsPage from './components/ReportsPage';
import { DashboardIcon, EmployeeIcon, DocumentIcon, ReportIcon } from './components/icons';

const NavLink: React.FC<{
  icon: React.ReactNode;
  label: NavItem;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors ${
      isActive
        ? 'bg-accent/10 text-accent font-semibold'
        : 'text-gray-300 hover:bg-primary/50 hover:text-white'
    }`}
    onClick={onClick}
  >
    {icon}
    <span className="ml-4">{label}</span>
  </li>
);

const Sidebar: React.FC<{ activeItem: NavItem; onNavigate: (item: NavItem) => void }> = ({ activeItem, onNavigate }) => {
  const navItems: { label: NavItem; icon: React.ReactNode }[] = [
    { label: 'Dashboard', icon: <DashboardIcon className="h-6 w-6" /> },
    { label: 'Employees', icon: <EmployeeIcon className="h-6 w-6" /> },
    { label: 'Documents', icon: <DocumentIcon className="h-6 w-6" /> },
    { label: 'Reports', icon: <ReportIcon className="h-6 w-6" /> },
  ];

  return (
    <div className="w-64 bg-primary text-white flex flex-col h-screen fixed">
      <div className="p-6 text-center border-b border-white/10">
        <h1 className="text-2xl font-bold">HRM System</h1>
      </div>
      <nav className="flex-1 p-4">
        <ul>
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              icon={item.icon}
              label={item.label}
              isActive={activeItem === item.label}
              onClick={() => onNavigate(item.label)}
            />
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center">
            <img src="https://picsum.photos/id/1027/200/200" alt="Admin" className="h-10 w-10 rounded-full object-cover" />
            <div className="ml-3">
                <p className="font-semibold">Admin User</p>
                <p className="text-sm text-gray-400">admin@example.com</p>
            </div>
        </div>
      </div>
    </div>
  );
};


const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<NavItem>('Dashboard');
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);

  const handleAddEmployee = useCallback((employeeData: Omit<Employee, 'id'>) => {
    setEmployees(prev => [
      ...prev,
      { id: new Date().toISOString(), ...employeeData }
    ]);
  }, []);

  const handleUpdateEmployee = useCallback((updatedEmployee: Employee) => {
    setEmployees(prev => prev.map(e => e.id === updatedEmployee.id ? updatedEmployee : e));
  }, []);

  const handleDeleteEmployee = useCallback((employeeId: string) => {
    setEmployees(prev => prev.filter(e => e.id !== employeeId));
  }, []);

  const renderContent = () => {
    switch (activeItem) {
      case 'Dashboard':
        return <Dashboard employees={employees} />;
      case 'Employees':
        return <EmployeeManagement 
                    employees={employees} 
                    onAddEmployee={handleAddEmployee}
                    onUpdateEmployee={handleUpdateEmployee}
                    onDeleteEmployee={handleDeleteEmployee}
                />;
      case 'Documents':
        return <DocumentsPage />;
      case 'Reports':
        return <ReportsPage employees={employees} />;
      default:
        return <Dashboard employees={employees} />;
    }
  };

  return (
    <div className="flex h-screen bg-light">
      <Sidebar activeItem={activeItem} onNavigate={setActiveItem} />
      <main className="flex-1 ml-64 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
