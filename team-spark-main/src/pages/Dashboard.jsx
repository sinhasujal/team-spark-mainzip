import { useSelector } from 'react-redux';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { TeamLeadView } from '../components/TeamLeadView';
import { TeamMemberView } from '../components/TeamMemberView';
import { EmployeeChart } from '../components/EmployeeChart';
import { AvailabilityTiles } from '../components/AvailabilityTiles';
import { EmployeeDonutChart } from '../components/EmployeeDonutChart';
import { KPIPanel } from '../components/KPIPanel';

export const Dashboard = () => {
  const currentRole = useSelector((state) => state.role.currentUserRole);
  const isTeamLead = currentRole === 'team_lead';

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <main className="flex-1 p-4 lg:p-6 xl:p-8 overflow-x-hidden">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 lg:gap-6">
            <div className="xl:col-span-8 space-y-4 lg:space-y-6">
              <EmployeeChart />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                <AvailabilityTiles />
                <EmployeeDonutChart />
              </div>

              {isTeamLead ? <TeamLeadView /> : <TeamMemberView />}
            </div>

            <div className="xl:col-span-4">
              <div className="xl:sticky xl:top-24">
                <KPIPanel />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
