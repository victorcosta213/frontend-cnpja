import { Layout, Typography, Button } from "antd";
import { ApiOutlined, MenuOutlined } from "@ant-design/icons";

const { Header } = Layout;
const { Title } = Typography;

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  isMobile: boolean;
}

export default function AppHeader({ collapsed, setCollapsed, isMobile }: HeaderProps) {
  return (
    <Header
      style={{
        background: "#001529",
        color: "white",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 64,
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            color: "white",
            fontSize: 20,
            marginRight: 8,
            display: "flex",
            alignItems: "center",
          }}
        />
        <ApiOutlined style={{ fontSize: 26, color: "#1890ff" }} />
        <Title level={4} style={{ color: "white", margin: 0 }}>
          Fiscaliza-CRT
        </Title>
      </div>
    </Header>
  );
}
