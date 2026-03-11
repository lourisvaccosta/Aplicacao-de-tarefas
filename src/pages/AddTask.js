import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";

const AddTask = () => {
  const [text, setText] = useState("");
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTask({ id: Date.now(), text });
    navigate("/"); // Redireciona de volta para a Home
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Adicionar Tarefa</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="O que precisa ser feito?"
          style={{ padding: "8px", width: "200px" }}
        />
        <button
          type="submit"
          style={{ padding: "8px 12px", marginLeft: "10px" }}
        >
          Salvar
        </button>
      </form>
      <br />
      <button onClick={() => navigate("/")}>Voltar</button>
    </div>
  );
};

export default AddTask;
