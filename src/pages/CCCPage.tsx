import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Spin, message, Table, Button, Tag } from "antd";
import api from "../api/api";

const { Title } = Typography;

export default function CCCPage() {
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<any[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const cnpjParam = params.get("cnpj");

  useEffect(() => {
    if (cnpjParam) consultarCCC(cnpjParam);
  }, [cnpjParam]);

  const consultarCCC = async (cnpj: string) => {
    try {
      setLoading(true);
      message.loading({ content: "Consultando CCC...", key: "consulta" });
      const response = await api.get(`/ccc/${cnpj}`);
      console.log("📦 Dados CCC:", response.data);
      setDados(response.data.registrations || []);
      message.success({ content: "Consulta concluída!", key: "consulta" });
    } catch {
      message.error({ content: "Erro ao consultar CCC.", key: "consulta" });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: "UF", dataIndex: "state", key: "state" },
    { title: "Número IE", dataIndex: "number", key: "number" },
    {
      title: "Status",
      dataIndex: ["status", "text"],
      key: "status",
      render: (text: string) => <Tag color="green">{text || "Ativa"}</Tag>,
    },
  ];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 20px" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 40 }}>
        Cadastro Centralizado de Contribuintes (CCC)
      </Title>

      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "100px auto" }} />
      ) : (
        <Card>
          <Table dataSource={dados} columns={columns} pagination={false} />
        </Card>
      )}

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <Button type="primary" onClick={() => navigate("/")}>
          Voltar
        </Button>
      </div>
    </div>
  );
}
