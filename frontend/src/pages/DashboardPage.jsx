import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import AdminDashboard   from '../components/AdminDashboard'
import OfficerDashboard from '../components/OfficerDashboard'
import SoldierDashboard from '../components/SoldierDashboard'

/**
 * DashboardPage — renders the role-appropriate dashboard.
 */
export default function DashboardPage() {
  const { user } = useAuth()

  const renderDashboard = () => {
    switch (user?.role) {
      case 'ADMIN':   return <AdminDashboard />
      case 'OFFICER': return <OfficerDashboard />
      case 'SOLDIER': return <SoldierDashboard />
      default:        return <SoldierDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-mil-dark flex flex-col">
      <Navbar />
      <div className="flex-1 flex overflow-hidden">
        {renderDashboard()}
      </div>
    </div>
  )
}
