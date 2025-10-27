import { useNavigate } from "react-router-dom";
import { Input, Row, Col, Card, Button, Typography, Space } from "antd";
import {
  BankOutlined,
  GlobalOutlined,
  TeamOutlined,
  FileSearchOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import { useState } from "react";

const { Title, Text } = Typography;

export default function Home() {
  const [cnpj, setCnpj] = useState("");
  const navigate = useNavigate();

  const handleSearch = (path: string) => {
    if (!cnpj) return;
    navigate(`${path}?cnpj=${cnpj}`);
  };

  const sections = [
    {
      title: "Receita Federal",
      icon: <BankOutlined style={{ fontSize: 36, color: "#1890ff" }} />,
      path: "/receita",
    },
    {
      title: "Simples Nacional",
      icon: <TeamOutlined style={{ fontSize: 36, color: "#52c41a" }} />,
      path: "/simples",
    },
    {
      title: "Cadastro de Contribuintes (CCC)",
      icon: <FileSearchOutlined style={{ fontSize: 36, color: "#faad14" }} />,
      path: "/ccc",
    },
    {
      title: "SUFRAMA",
      icon: <GlobalOutlined style={{ fontSize: 36, color: "#722ed1" }} />,
      path: "/suframa",
    },
    {
      title: "Geolocalização",
      icon: <EnvironmentOutlined style={{ fontSize: 36, color: "#eb2f96" }} />,
      path: "/geo",
    },
  ];

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <Title level={2}>Consulta Integrada de CNPJ</Title>
      <Text type="secondary">
        Utilize a API Integradora CNPJA para consultar dados empresariais de forma rápida e unificada.
      </Text>

      <div style={{ maxWidth: 400, margin: "20px auto" }}>
        <Input.Search
          placeholder="Digite o CNPJ (somente números)"
          enterButton="Buscar"
          size="large"
          value={cnpj}
          onChange={(e) => setCnpj(e.target.value)}
          onSearch={() => handleSearch("/receita")}
        />
      </div>

      <Row gutter={[16, 16]} justify="center" style={{ marginTop: 30 }}>
        {sections.map((item) => (
          <Col key={item.path} xs={22} sm={10} md={8} lg={6}>
            <Card
              hoverable
              style={{ borderRadius: 10 }}
              onClick={() => handleSearch(item.path)}
            >
              <Space direction="vertical" align="center" style={{ width: "100%" }}>
                {item.icon}
                <Text strong>{item.title}</Text>
                <Button type="primary" onClick={() => handleSearch(item.path)}>
                  Acessar
                </Button>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
