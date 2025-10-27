import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Spin, message, Table, Button, Tag } from "antd";
import api from "../api/api";

const { Title } = Typography;

export default function SuframaPage() {
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<any[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const cnpjParam = params.get("cnpj");

  useEffect(() => {
    if (cnpjParam) consultarSuframa(cnpjParam);
  }, [cnpjParam]);

  const consultarSuframa = async (cnpj: string) => {
    try {
      setLoading(true);
      message.loading({ content: "Consultando SUFRAMA...", key: "consulta" });
      const response = await api.get(`/suframa/${cnpj}`);
      console.log("📦 Dados SUFRAMA:", response.data);
      setDados(response.data.suframa || []);
      message.success({ content: "Consulta concluída!", key: "consulta" });
    } catch {
      message.error({ content: "Erro ao consultar SUFRAMA.", key: "consulta" });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: "Número", dataIndex: "number", key: "number" },
    { title: "Data de Cadastro", dataIndex: "since", key: "since" },
    {
      title: "Situação",
      dataIndex: "approved",
      key: "approved",
      render: (aprovado: boolean) => (
        <Tag color={aprovado ? "green" : "red"}>
          {aprovado ? "Aprovada" : "Pendente"}
        </Tag>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 20px" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 40 }}>
        Dados SUFRAMA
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
