import { useRef, useState, type FormEvent } from "react";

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

function UncontrolledForm(): React.JSX.Element {
  const formRef = useRef<HTMLFormElement>(null);
  const [erros, setErros] = useState<FormErros>({});
  const [dadosSubmetidos, setDadosSubmetidos] = useState<EncomendaData | null>(
    null,
  );

  const validarFormulario = (dados: EncomendaData): boolean => {
    const novosErros: FormErros = {};

    if (!dados.nome.trim()) {
      novosErros.nome = "O nome é obrigatório.";
    }
    if (!dados.morada.trim()) {
      novosErros.morada = "A morada é obrigatória.";
    }
    if (!dados.aceitouTermos) {
      novosErros.aceitouTermos = "Deve aceitar os termos e condições";
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const dadosExtraidos: EncomendaData = {
      nome: (formData.get("nome") as string) || "",
      morada: (formData.get("morada") as string) || "",
      metodoEnvio: (formData.get("metodoEnvio") as MetodoEnvio) || "normal",
      extras: formData.getAll("extras") as ExtraEncomenda[],
      aceitouTermos: formData.get("aceitouTermos") === "on",
    };

    if (validarFormulario(dadosExtraidos)) {
      setDadosSubmetidos(dadosExtraidos);
      formRef.current?.reset();
      console.log("Encomenda submetida (Não Controlado):", dadosExtraidos);
    } else {
      setDadosSubmetidos(null);
    }
  };

  const handleReset = () => {
    formRef.current?.reset();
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
      <span className="badge text-bg-success mb-2">Versão Não Controlada</span>
      <h2>Registo de Encomenda</h2>
      <hr />

      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="uncontrolled-nome" className="form-label fw-bold">
            Nome do Cliente:
          </label>
          <input
            type="text"
            id="uncontrolled-nome"
            name="nome"
            defaultValue=""
            className="form-control"
          />
          {erros.nome && (
            <div style={{ color: "red", fontSize: "0.85rem", marginTop: "0.25rem" }}>
              {erros.nome}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="uncontrolled-morada" className="form-label fw-bold">
            Morada:
          </label>
          <input
            type="text"
            id="uncontrolled-morada"
            name="morada"
            defaultValue=""
            className="form-control"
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
              <label htmlFor={`uncontrolled-envio-${opcao.value}`}>
                <input
                  type="radio"
                  id={`uncontrolled-envio-${opcao.value}`}
                  name="metodoEnvio"
                  value={opcao.value}
                  defaultChecked={opcao.value === "normal"}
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
              <label htmlFor={`uncontrolled-extra-${opcao.value}`}>
                <input
                  type="checkbox"
                  id={`uncontrolled-extra-${opcao.value}`}
                  name="extras"
                  value={opcao.value}
                  defaultChecked={opcao.value === "embrulho_presente"}
                  className="me-1"
                />
                {opcao.label}
              </label>
            </div>
          ))}
        </div>

        <div className="mb-3">
          <label htmlFor="uncontrolled-termos">
            <input
              type="checkbox"
              id="uncontrolled-termos"
              name="aceitouTermos"
              defaultChecked={false}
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

export default UncontrolledForm;
