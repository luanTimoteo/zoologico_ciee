import { useEffect, useState } from "react";

export default function Cuidados() {
  const [cuidados, setCuidados] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    frequencia: ""
  });

  const carregarCuidados = async () => {
    const resposta = await fetch("http://localhost:3000/cuidados");
    const dados = await resposta.json();
    setCuidados(dados);
  };

  useEffect(() => {
    carregarCuidados();
  }, []);

  const cadastrarCuidado = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3000/cuidados", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    carregarCuidados();

    setForm({
      nome: "",
      descricao: "",
      frequencia: ""
    });
  };

  const deletarCuidado = async (id) => {
    await fetch(`http://localhost:3000/cuidados/${id}`, { method: "DELETE" });
    carregarCuidados();
  };

  return (
    <div style={{ color: "white" }}>
      <h1>Lista de Cuidados</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {cuidados.length === 0 ? (
          <p>Nenhum cuidado cadastrado.</p>
        ) : (
          cuidados.map((cuidado) => (
            <div
              key={cuidado.id}
              style={{
                background: "white",
                color: "black",
                padding: "20px",
                borderRadius: "10px",
                width: "100%",
                maxWidth: "400px",
                boxShadow: "0 0 10px rgba(0,0,0,0.3)"
              }}
            >
              <h3>{cuidado.nome}</h3>
              <p><strong>Descrição:</strong> {cuidado.descricao}</p>
              <p><strong>Frequência:</strong> {cuidado.frequencia}</p>

              <button
                onClick={() => deletarCuidado(cuidado.id)}
                style={{
                  marginTop: "10px",
                  padding: "10px 15px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Excluir
              </button>
            </div>
          ))
        )}
      </div>

      <hr style={{ margin: "40px 0", borderColor: "white" }} />

      <h2>Cadastrar Novo Cuidado</h2>

      <form
        onSubmit={cadastrarCuidado}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: "400px",
          gap: "10px"
        }}
      >
        <input
          placeholder="Nome"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />

        <input
          placeholder="Descrição"
          value={form.descricao}
          onChange={(e) => setForm({ ...form, descricao: e.target.value })}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />

        <input
          placeholder="Frequência"
          value={form.frequencia}
          onChange={(e) => setForm({ ...form, frequencia: e.target.value })}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />

        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "12px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Cadastrar
        </button>
      </form>
    </div>
  );
}
