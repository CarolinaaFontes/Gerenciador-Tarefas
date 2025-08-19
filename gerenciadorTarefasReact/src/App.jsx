import Tasks from "./componentes/tasks";
import AddTask from "./componentes/AddTask";

function App() {
  return (
    <div>
      <h1> Gerenciador de tarefas</h1>
      <AddTask/>
      <Tasks />
    </div>
  );
}

export default App;
