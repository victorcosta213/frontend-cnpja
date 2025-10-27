import { Layout, Menu } from "antd";
import {
  HomeOutlined,
  BankOutlined,
  TeamOutlined,
  FileSearchOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const { Sider } = Layout;

interface SidebarProps {
  collapsed?: boolean;
  onSelect?: () => void;
}

export default function Sidebar({ collapsed, onSelect }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { key: "/", label: "Início", icon: <HomeOutlined /> },
    { key: "/receita", label: "Receita Federal", icon: <BankOutlined /> },
    { key: "/filtros", label: "Filtros CNAE", icon: <SearchOutlined /> },

    { key: "/simples", label: "Simples Nacional", icon: <TeamOutlined /> },
    { key: "/ccc", label: "CCC", icon: <FileSearchOutlined /> },
    { key: "/suframa", label: "SUFRAMA", icon: <GlobalOutlined /> },
    { key: "/geo", label: "Geolocalização", icon: <EnvironmentOutlined /> },
  ];

  const handleClick = (info: any) => {
    navigate(info.key);
    if (onSelect) onSelect();
  };

  return (
    <Sider
      width={200}
      collapsed={collapsed}
      collapsedWidth={0}
      style={{
        background: "#001529",
        position: "fixed",
        top: 64,
        left: 0,
        height: "calc(100vh - 64px)",
        borderRight: 0,
      }}
      breakpoint="lg"
      trigger={null}
    >
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={handleClick}
        items={items}
        style={{ height: "100%", borderRight: 0 }}
      />
    </Sider>
  );
}
