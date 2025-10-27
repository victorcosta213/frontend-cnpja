import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Card,
  Typography,
  Spin,
  message,
  Descriptions,
  Button,
  Collapse,
  Tag,
  List,
} from "antd";
import api from "../api/api";

const { Title } = Typography;
const { Panel } = Collapse;

interface CNPJData {
  taxId?: string;
  alias?: string;
  founded?: string;
  company?: {
    name?: string;
    nature?: { id?: number; text?: string };
    size?: { id?: number; text?: string };
  };
  address?: {
    street?: string;
    number?: string;
    district?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  mainActivity?: { id?: number; text?: string };
  sideActivities?: { id?: number; text?: string }[];
  status?: { id?: number; text?: string };
}

export default function ReceitaPage() {
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<CNPJData | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const cnpjParam = params.get("cnpj");

  useEffect(() => {
    if (!cnpjParam) return;
    consultarReceita(cnpjParam);
  }, [cnpjParam]);

  const consultarReceita = async (cnpj: string) => {
    try {
      setLoading(true);
      message.loading({ content: "Consultando Receita Federal...", key: "consulta" });

      const response = await api.get(`/receita/${cnpj}`);
      console.log("📦 Dados recebidos:", response.data);
      setDados(response.data);

      message.success({ content: "Dados carregados com sucesso!", key: "consulta" });
    } catch (error: any) {
      console.error(error);
      message.error({ content: "Erro ao consultar a Receita Federal.", key: "consulta" });
      setDados(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 950, margin: "0 auto", padding: "100px 20px" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 40 }}>
        Dados da Receita Federal
      </Title>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 100 }}>
          <Spin size="large" tip="Consultando dados..." />
        </div>
      ) : !dados ? (
        <Card style={{ textAlign: "center" }}>
          <p>Nenhum dado encontrado. Volte e insira um CNPJ válido.</p>
          <Button type="primary" onClick={() => navigate("/")}>
            Voltar
          </Button>
        </Card>
      ) : (
        <>
          <Card
            title={
              <span style={{ fontWeight: 600 }}>
                {dados.company?.name || "Empresa"}{" "}
                <span style={{ color: "#999" }}>({dados.taxId})</span>
              </span>
            }
            style={{
              borderRadius: 10,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              marginBottom: 30,
            }}
          >
            <Descriptions bordered column={1} size="middle">
              <Descriptions.Item label="Nome Fantasia">
                {dados.alias || "Não informado"}
              </Descriptions.Item>

              <Descriptions.Item label="Natureza Jurídica">
                {dados.company?.nature?.text || "Não informado"}
              </Descriptions.Item>

              <Descriptions.Item label="Porte">
                {dados.company?.size?.text || "Não informado"}
              </Descriptions.Item>

              <Descriptions.Item label="Situação Cadastral">
                {dados.status?.text || "Não informado"}
              </Descriptions.Item>

              <Descriptions.Item label="Data de Abertura">
                {dados.founded || "Não informado"}
              </Descriptions.Item>

              <Descriptions.Item label="Atividade Principal">
                {dados.mainActivity
                  ? `${dados.mainActivity.id} - ${dados.mainActivity.text}`
                  : "Não informado"}
              </Descriptions.Item>

              <Descriptions.Item label="Endereço">
                {dados.address
                  ? `${dados.address.street}, ${dados.address.number} - ${dados.address.district}, ${dados.address.city}/${dados.address.state}, CEP: ${dados.address.zip}`
                  : "Não informado"}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Outras atividades */}
          <Collapse
            style={{
              borderRadius: 10,
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              marginBottom: 30,
            }}
          >
            <Panel header="Atividades Secundárias" key="1">
              {dados.sideActivities && dados.sideActivities.length > 0 ? (
                <List
                  bordered
                  size="small"
                  dataSource={dados.sideActivities}
                  renderItem={(item) => (
                    <List.Item>
                      {item.id} - {item.text}
                    </List.Item>
                  )}
                />
              ) : (
                <p>Nenhuma atividade secundária registrada.</p>
              )}
            </Panel>
          </Collapse>

          {/* Voltar */}
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Button type="primary" onClick={() => navigate("/")}>
              Voltar
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
