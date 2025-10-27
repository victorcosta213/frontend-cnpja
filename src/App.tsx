import { useState, useEffect } from "react";
import { Layout, Drawer } from "antd";
import { BrowserRouter as Router } from "react-router-dom";
import AppHeader from "./components/Header";
import Sidebar from "./components/Sidebar";
import AppFooter from "./components/Footer";
import AppRoutes from "./routes";
import "./styles/global.css";

const { Content } = Layout;

export default function App() {
  const [collapsed, setCollapsed] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Router>
      <Layout style={{ minHeight: "100vh" }}>
       
        <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} isMobile={isMobile} />

        
        {!isMobile && <Sidebar collapsed={collapsed} />}

        
        {isMobile && (
          <Drawer
            placement="left"
            closable={false}
            open={!collapsed}
            onClose={() => setCollapsed(true)}
            bodyStyle={{ padding: 0 }}
            width={220}
          >
            <Sidebar collapsed={false} onSelect={() => setCollapsed(true)} />
          </Drawer>
        )}

       
        <Layout
          style={{
            marginLeft: !isMobile && !collapsed ? 200 : 0,
            paddingTop: 64,
            background: "#f0f2f5",
            transition: "all 0.3s ease",
          }}
        >
          <Content
            style={{
              margin: "24px 16px 0",
              padding: 24,
              background: "#fff",
              minHeight: "calc(100vh - 128px)",
              borderRadius: 8,
            }}
          >
            <AppRoutes />
          </Content>
          <AppFooter />
        </Layout>
      </Layout>
    </Router>
  );
}
