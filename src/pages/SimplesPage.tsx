import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Spin, message, Descriptions, Button } from "antd";
import api from "../api/api";

const { Title } = Typography;

export default function SimplesPage() {
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<any>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const cnpjParam = params.get("cnpj");

  useEffect(() => {
    if (cnpjParam) consultarSimples(cnpjParam);
  }, [cnpjParam]);

  const consultarSimples = async (cnpj: string) => {
    try {
      setLoading(true);
      message.loading({ content: "Consultando Simples Nacional...", key: "consulta" });
      const response = await api.get(`/simples/${cnpj}`);
      console.log("📦 Dados Simples:", response.data);
      setDados(response.data);
      message.success({ content: "Consulta concluída!", key: "consulta" });
    } catch (error) {
      message.error({ content: "Erro ao consultar Simples Nacional.", key: "consulta" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 20px" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 40 }}>
        Dados do Simples Nacional
      </Title>

      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "100px auto" }} />
      ) : dados ? (
        <Card bordered>
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Optante Simples">
              {dados.company?.simples?.optant ? "Sim" : "Não"}
            </Descriptions.Item>
            <Descriptions.Item label="Desde">
              {dados.company?.simples?.since || "Não informado"}
            </Descriptions.Item>
            <Descriptions.Item label="Optante SIMEI">
              {dados.company?.simei?.optant ? "Sim" : "Não"}
            </Descriptions.Item>
            <Descriptions.Item label="Desde">
              {dados.company?.simei?.since || "Não informado"}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      ) : (
        <p style={{ textAlign: "center" }}>Nenhum dado encontrado.</p>
      )}

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <Button type="primary" onClick={() => navigate("/")}>
          Voltar
        </Button>
      </div>
    </div>
  );
}
