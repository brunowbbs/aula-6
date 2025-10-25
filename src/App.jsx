//useState - estado
//use -> hook

import { useState } from "react";

function App() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  function addTarefa() {
    // const copiaEstado = [...tarefas];
    // copiaEstado.push(tarefa);
    // setTarefas(copiaEstado);

    if (tarefa.trim()) {
      setTarefas([...tarefas, tarefa]);
      setTarefa("");
    }
  }

  function removerTarefa(indexParaApagar) {
    const copiaTarefas = tarefas.filter((_, index) => indexParaApagar != index);

    setTarefas(copiaTarefas);
  }

  return (
    <>
      <div>
        <input
          placeholder="Nome da tarefa"
          value={tarefa}
          onChange={(event) => setTarefa(event.target.value)}
        />
        <button onClick={addTarefa}>Adicionar</button>
      </div>

      <div>
        {tarefas.map((tarefa, index) => (
          <div style={{ display: "flex" }}>
            <p key={index}>{tarefa}</p>
            <button onClick={() => removerTarefa(index)}>Remover</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
