import { useState, type ChangeEvent, type FormEvent } from "react";

type MetodoEnvio = "normal" | "expresso" | "loja";
type ExtraEncomenda = "embrulho_presente" | "seguro_transporte" | "fatura_papel";

interface EncomendaData {
  nome: string;
  morada: string;
  metodoEnvio: MetodoEnvio;
  extras: ExtraEncomenda[];
  aceitouTermos: boolean;
}

interface FormErros {
  nome?: string;
  morada?: string;
  aceitouTermos?: string;
}

const OPCOES_ENVIO: { value: MetodoEnvio; label: string }[] = [
  { value: "normal", label: "Envio Normal (3-5 dias)" },
  { value: "expresso", label: "Envio Expresso (24h)" },
  { value: "loja", label: "Levantamento em Loja" },
];

const OPCOES_EXTRAS: { value: ExtraEncomenda; label: string }[] = [
  { value: "embrulho_presente", label: "Embrulho para presente" },
  { value: "seguro_transporte", label: "Seguro de transporte" },
  { value: "fatura_papel", label: "Incluir fatura em papel" },
];

const estadoInicial: EncomendaData = {
  nome: "",
  morada: "",
  metodoEnvio: "normal",
  extras: ["embrulho_presente"],
  aceitouTermos: false,
};

function ControlledForm(): React.JSX.Element {
  const [formData, setFormData] = useState<EncomendaData>(estadoInicial);
  const [erros, setErros] = useState<FormErros>({});
  const [dadosSubmetidos, setDadosSubmetidos] = useState<EncomendaData | null>(
    null,
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleExtraChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value as ExtraEncomenda;
    const { checked } = e.target;

    setFormData((prevData) => {
      const extrasAtualizados = checked
        ? [...prevData.extras, value]
        : prevData.extras.filter((extra) => extra !== value);

      const extrasOrdenados = OPCOES_EXTRAS.map((opcao) => opcao.value).filter(
        (extra) => extrasAtualizados.includes(extra),
      );

      return {
        ...prevData,
        extras: extrasOrdenados,
      };
    });
  };

  const handleTermosChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      aceitouTermos: checked,
    }));
  };

  const validarFormulario = (): boolean => {
    const novosErros: FormErros = {};

    if (!formData.nome.trim()) {
      novosErros.nome = "O nome é obrigatório.";
    }
    if (!formData.morada.trim()) {
      novosErros.morada = "A morada é obrigatória.";
    }
    if (!formData.aceitouTermos) {
      novosErros.aceitouTermos = "Deve aceitar os termos e condições";
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validarFormulario()) {
      setDadosSubmetidos(formData);
      setFormData(estadoInicial);
      console.log("Encomenda submetida (Controlado):", formData);
    } else {
      setDadosSubmetidos(null);
    }
  };

  const handleReset = () => {
    setFormData(estadoInicial);
    setErros({});
    setDadosSubmetidos(null);
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <span className="badge text-bg-primary mb-2">Versão Controlada</span>
      <h2>Registo de Encomenda</h2>
      <hr />

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="controlled-nome" className="form-label fw-bold">
            Nome do Cliente:
          </label>
          <input
            type="text"
            id="controlled-nome"
            name="nome"
            className="form-control"
            value={formData.nome}
            onChange={handleChange}
          />
          {erros.nome && (
            <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.25rem" }}>
              {erros.nome}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="controlled-morada" className="form-label fw-bold">
            Morada:
          </label>
          <input
            type="text"
            id="controlled-morada"
            name="morada"
            className="form-control"
            value={formData.morada}
            onChange={handleChange}
          />
          {erros.morada && (
            <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.25rem" }}>
              {erros.morada}
            </div>
          )}
        </div>

        <div className="mb-3">
          <span className="form-label fw-bold d-block">Método de Envio:</span>
          {OPCOES_ENVIO.map((opcao) => (
            <div key={opcao.value}>
              <label htmlFor={`controlled-envio-${opcao.value}`}>
                <input
                  type="radio"
                  id={`controlled-envio-${opcao.value}`}
                  name="metodoEnvio"
                  value={opcao.value}
                  checked={formData.metodoEnvio === opcao.value}
                  onChange={handleChange}
                  className="me-1"
                />
                {opcao.label}
              </label>
            </div>
          ))}
        </div>

        <div className="mb-3">
          <span className="form-label fw-bold d-block">
            Extras da encomenda:
          </span>
          {OPCOES_EXTRAS.map((opcao) => (
            <div key={opcao.value}>
              <label htmlFor={`controlled-extra-${opcao.value}`}>
                <input
                  type="checkbox"
                  id={`controlled-extra-${opcao.value}`}
                  name="extras"
                  value={opcao.value}
                  checked={formData.extras.includes(opcao.value)}
                  onChange={handleExtraChange}
                  className="me-1"
                />
                {opcao.label}
              </label>
            </div>
          ))}
        </div>

        <div className="mb-3">
          <label htmlFor="controlled-termos">
            <input
              type="checkbox"
              id="controlled-termos"
              name="aceitouTermos"
              checked={formData.aceitouTermos}
              onChange={handleTermosChange}
              className="me-1"
            />
            Aceito os termos e condições de envio
          </label>
          {erros.aceitouTermos && (
            <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.25rem" }}>
              {erros.aceitouTermos}
            </div>
          )}
        </div>

        <div className="d-flex justify-content-center gap-2 mt-3">
          <button type="submit" className="btn btn-primary">
            Submeter Encomenda
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary"
          >
            Repor Valores
          </button>
        </div>
      </form>

      {dadosSubmetidos && (
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            backgroundColor: "#f3f3f3",
            borderRadius: "4px",
          }}
        >
          <pre style={{ margin: 0, textAlign: "center" }}>
            {JSON.stringify(dadosSubmetidos, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default ControlledForm;
