import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";

const Home = () => {
  const { tasks, removeTask, editTask } = useContext(TaskContext);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const iniciarEdicao = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const salvarEdicao = (id) => {
    editTask({ id, text: editText });
    setEditingId(null); // Sai do modo de edição
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Minhas Tarefas</h2>
      <Link to="/add-task">
        <button style={{ marginBottom: "20px", padding: "8px 12px" }}>
          + Nova Tarefa
        </button>
      </Link>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "10px" }}>
            {editingId === task.id ? (
              // Modo de Edição
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => salvarEdicao(task.id)}>Salvar</button>
                <button onClick={() => setEditingId(null)}>Cancelar</button>
              </>
            ) : (
              // Modo de Visualização
              <>
                {task.text}
                <button
                  onClick={() => iniciarEdicao(task)}
                  style={{ marginLeft: "15px" }}
                >
                  Editar
                </button>
                <button
                  onClick={() => removeTask(task.id)}
                  style={{ color: "red", marginLeft: "5px" }}
                >
                  Excluir
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p>Nenhuma tarefa pendente!</p>}
    </div>
  );
};

export default Home;
