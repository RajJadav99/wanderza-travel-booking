import { Outlet } from 'react-router-dom';
import NavigationBar from '../components/ui/Navbar';

const MainLayout = () => {
  return (
    <div>
      <NavigationBar />
      <Outlet />
    </div>
  );
};

export default MainLayout;
