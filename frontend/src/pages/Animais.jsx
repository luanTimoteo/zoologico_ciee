import { useEffect, useState } from "react";

export default function Animais() {
  const [animais, setAnimais] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    dataNascimento: "",
    especie: "",
    habitat: "",
    paisOrigem: ""
  });

  const carregarAnimais = async () => {
    const resposta = await fetch("http://localhost:3000/animais");
    const dados = await resposta.json();
    setAnimais(dados);
  };

  useEffect(() => {
    carregarAnimais();
  }, []);

  const cadastrarAnimal = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:3000/animais", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    carregarAnimais();

    setForm({
      nome: "",
      descricao: "",
      dataNascimento: "",
      especie: "",
      habitat: "",
      paisOrigem: ""
    });
  };

  const deletarAnimal = async (id) => {
    await fetch(`http://localhost:3000/animais/${id}`, { method: "DELETE" });
    carregarAnimais();
  };

  return (
    <div style={{ color: "white" }}>
      <h1>Lista de Animais</h1>

      {/* LISTAGEM */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {animais.length === 0 ? (
          <p>Nenhum animal cadastrado.</p>
        ) : (
          animais.map((animal) => (
            <div
              key={animal.id}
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
              <h3>{animal.nome}</h3>
              <p><strong>Descrição:</strong> {animal.descricao}</p>
              <p><strong>Espécie:</strong> {animal.especie}</p>
              <p><strong>Habitat:</strong> {animal.habitat}</p>
              <p><strong>País de Origem:</strong> {animal.paisOrigem}</p>

              <button
                onClick={() => deletarAnimal(animal.id)}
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

      {/* FORM */}
      <h2>Cadastrar Novo Animal</h2>

      <form
        onSubmit={cadastrarAnimal}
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
          type="date"
          value={form.dataNascimento}
          onChange={(e) =>
            setForm({ ...form, dataNascimento: e.target.value })
          }
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />

        <input
          placeholder="Espécie"
          value={form.especie}
          onChange={(e) => setForm({ ...form, especie: e.target.value })}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />

        <input
          placeholder="Habitat"
          value={form.habitat}
          onChange={(e) => setForm({ ...form, habitat: e.target.value })}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />

        <input
          placeholder="País de Origem"
          value={form.paisOrigem}
          onChange={(e) => setForm({ ...form, paisOrigem: e.target.value })}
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
