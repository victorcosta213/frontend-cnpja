import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Spin, message, Button } from "antd";
import api from "../api/api";

const { Title } = Typography;

export default function GeoPage() {
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<any>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const cnpjParam = params.get("cnpj");

  useEffect(() => {
    if (cnpjParam) consultarGeo(cnpjParam);
  }, [cnpjParam]);

  const consultarGeo = async (cnpj: string) => {
    try {
      setLoading(true);
      message.loading({ content: "Consultando geolocalização...", key: "consulta" });
      const response = await api.get(`/geolocalizacao/${cnpj}`);
      console.log("📦 Dados Geolocalização:", response.data);
      setDados(response.data.address);
      message.success({ content: "Consulta concluída!", key: "consulta" });
    } catch {
      message.error({ content: "Erro ao consultar geolocalização.", key: "consulta" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 20px" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 40 }}>
        Geolocalização da Empresa
      </Title>

      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "100px auto" }} />
      ) : dados ? (
        <Card bordered>
          <p><b>Latitude:</b> {dados.latitude}</p>
          <p><b>Longitude:</b> {dados.longitude}</p>
          <p><b>Cidade:</b> {dados.city}</p>
          <p><b>Estado:</b> {dados.state}</p>

          <iframe
            title="Mapa"
            width="100%"
            height="350"
            style={{ borderRadius: "10px", marginTop: 20 }}
            loading="lazy"
            allowFullScreen
            src={`https://maps.google.com/maps?q=${dados.latitude},${dados.longitude}&z=15&output=embed`}
          ></iframe>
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
