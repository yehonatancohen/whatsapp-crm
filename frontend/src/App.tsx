import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';

import { Accounts } from './components/Accounts';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="flex min-h-screen">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 ml-60 p-8">
        {activePage === 'Dashboard' && <Dashboard />}
        {activePage === 'Accounts' && <Accounts />}
        {activePage !== 'Dashboard' && activePage !== 'Accounts' && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h2 className="text-xl font-semibold text-slate-300 mb-2">{activePage}</h2>
            <p className="text-slate-500 text-sm">Coming soon</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
