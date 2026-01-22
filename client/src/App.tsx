import "./App.css";
import Chat from "./pages/chat";
import Sidebar from "./pages/sidebar";
import Details from "./pages/details";

function App() {
  return (
    <div className="App">
    <Sidebar/>
      <Chat/>
      <Details/>
      </div>
  );
}

export default App;
