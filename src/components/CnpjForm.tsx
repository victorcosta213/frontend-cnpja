import { Input } from "antd";
import { useState } from "react";

interface Props {
  onSearch: (cnpj: string) => void;
  placeholder?: string;
}

export default function CnpjForm({ onSearch, placeholder }: Props) {
  const [cnpj, setCnpj] = useState("");

  const handleSearch = () => {
    if (!cnpj) return;
    onSearch(cnpj.replace(/\D/g, "")); 
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto" }}>
      <Input.Search
        placeholder={placeholder || "Digite o CNPJ"}
        enterButton="Buscar"
        size="large"
        value={cnpj}
        onChange={(e) => setCnpj(e.target.value)}
        onSearch={handleSearch}
      />
    </div>
  );
}
