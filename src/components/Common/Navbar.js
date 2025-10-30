import Link from 'next/link';
import { useRouter } from 'next/router';
import { Dropdown, Menu, Button, Badge, Avatar } from 'antd';
import { 
  UserOutlined, 
  LogoutOutlined, 
  DashboardOutlined,
  SolutionOutlined,
  MoneyCollectOutlined,
  TeamOutlined,
  DownOutlined,
  BellOutlined
} from '@ant-design/icons';
import { useAuth } from '@/context/AuthContext';

const Navbar = () => {
  const router = useRouter();
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  const userMenu = (
    <Menu>
      <Menu.Item key="profile" icon={<UserOutlined />}>
        <Link href="/profile">My Profile</Link>
      </Menu.Item>
      <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
        <Link href={`/${user?.role}/dashboard`}>Dashboard</Link>
      </Menu.Item>
      {isAdmin && (
        <>
          <Menu.Divider />
          <Menu.Item key="admin-requests" icon={<SolutionOutlined />}>
            <Link href="/admin/requests">Manage Requests</Link>
          </Menu.Item>
          <Menu.Item key="admin-donations" icon={<MoneyCollectOutlined />}>
            <Link href="/admin/donations">Manage Donations</Link>
          </Menu.Item>
          <Menu.Item key="admin-users" icon={<TeamOutlined />}>
            <Link href="/admin/users">Manage Users</Link>
          </Menu.Item>
        </>
      )}
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
        Logout
      </Menu.Item>
    </Menu>
  );

  return (
    <nav className="bg-gradient-to-r from-blue-300 to-indigo-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
        <div className="flex items-center">
          <img 
            src="/images/alhikmahlogo.png" 
            alt="Alhikmah Logo" 
            className="h-16 object-contain cursor-pointer"
            onClick={() => navigate('/')}
          />
        </div>
          <Link href="/" className="text-2xl font-bold flex items-center">
            <span className="bg-white text-blue-600 px-2 py-1 rounded mr-2">AH</span>
            <span className="hidden sm:inline">Donation Portal</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/about" className="hover:text-blue-200 transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-blue-200 transition">
              Contact
            </Link>
            {isAdmin && (
              <Link href="/admin/dashboard" className="hover:text-blue-200 transition">
                Admin
              </Link>
            )}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Badge count={5} className="mr-2">
                  <Button 
                    type="text" 
                    icon={<BellOutlined className="text-white text-xl" />}
                    className="flex items-center justify-center"
                  />
                </Badge>
                
                <Dropdown overlay={userMenu} trigger={['click']}>
                  <div className="flex items-center space-x-2 cursor-pointer hover:bg-blue-700 px-3 py-1 rounded transition">
                    <Avatar 
                      size="small" 
                      icon={<UserOutlined />} 
                      className="bg-blue-500"
                    />
                    <span className="hidden md:inline font-medium">{user.name}</span>
                    <DownOutlined className="text-xs" />
                  </div>
                </Dropdown>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button 
                    type="text" 
                    className="text-white hover:bg-blue-700 h-10 flex items-center"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button 
                    type="primary" 
                    className="bg-white text-blue-600 hover:bg-gray-100 h-10 flex items-center"
                  >
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;