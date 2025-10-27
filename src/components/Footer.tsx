import { Layout } from "antd";

const { Footer } = Layout;

export default function AppFooter() {
  return (
    <Footer style={{ textAlign: "center", background: "#f0f2f5" }}>
      © {new Date().getFullYear()} — Desenvolvido por <b>Victor Costa</b>
    </Footer>
  );
}
