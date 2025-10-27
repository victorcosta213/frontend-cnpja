import { useState } from "react";
import { Input, Button, Card, Table, Typography, message, Row, Col } from "antd";
import api from "../api/api";

const { Title } = Typography;

interface Empresa {
  taxId: string;
  name: string;
  mainActivity?: { id: string; text: string };
  address?: { city: string; state: string };
  status?: { text: string };
}

export default function FiltroPage() {
  const [loading, setLoading] = useState(false);
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [cnae, setCnae] = useState("");
  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");

  const buscarEmpresas = async () => {
    if (!cnae || !estado) {
      message.warning("Informe pelo menos o CNAE e o Estado.");
      return;
    }

    try {
      setLoading(true);
      message.loading({ content: "Buscando empresas...", key: "busca" });

      const params: any = { cnae, estado };
      if (cidade) params.cidade = cidade;

      const response = await api.get("/filtros/empresas", { params });
      console.log("📦 Dados recebidos:", response.data);

      let dados = [];
      if (Array.isArray(response.data)) {
        dados = response.data;
      } else if (Array.isArray(response.data.companies)) {
        dados = response.data.companies;
      } else if (response.data.results && Array.isArray(response.data.results)) {
        dados = response.data.results;
      } else if (response.data.items && Array.isArray(response.data.items)) {
        dados = response.data.items;
      }

      setEmpresas(dados);
      message.success({ content: "Busca concluída com sucesso!", key: "busca" });
    } catch (error: any) {
      console.error(error);
      message.error({ content: "Erro ao buscar empresas.", key: "busca" });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "CNPJ",
      dataIndex: "taxId",
      key: "taxId",
      render: (text: string) => (
        <a href={`/receita?cnpj=${text}`} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      ),
    },
    {
      title: "Razão Social",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Atividade Principal",
      dataIndex: ["mainActivity", "text"],
      key: "atividade",
      render: (text: string) => text || "Não informado",
    },
    {
      title: "Cidade",
      dataIndex: ["address", "city"],
      key: "cidade",
      render: (text: string) => text || "-",
    },
    {
      title: "Estado",
      dataIndex: ["address", "state"],
      key: "estado",
      render: (text: string) => text || "-",
    },
    {
      title: "Status",
      dataIndex: ["status", "text"],
      key: "status",
      render: (text: string) => text || "-",
    },
  ];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 20px" }}>
      <Card
        style={{
          borderRadius: 10,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          marginBottom: 30,
        }}
      >
        <Title level={3} style={{ textAlign: "center", marginBottom: 20 }}>
          Filtro de Empresas por CNAE e Estado
        </Title>

        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8}>
            <Input
              placeholder="CNAE (ex: 6422100)"
              value={cnae}
              onChange={(e) => setCnae(e.target.value)}
            />
          </Col>
          <Col xs={24} sm={8}>
            <Input
              placeholder="Estado (ex: PE)"
              value={estado}
              onChange={(e) => setEstado(e.target.value.toUpperCase())}
            />
          </Col>
          <Col xs={24} sm={8}>
            <Input
              placeholder="Cidade (opcional)"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
            />
          </Col>
          <Col xs={24} style={{ textAlign: "center", marginTop: 10 }}>
            <Button
              type="primary"
              loading={loading}
              onClick={buscarEmpresas}
              style={{ width: 200 }}
            >
              Buscar
            </Button>
          </Col>
        </Row>
      </Card>

      <Card
        style={{
          borderRadius: 10,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Table
          dataSource={empresas}
          columns={columns}
          loading={loading}
          rowKey="taxId"
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
}
