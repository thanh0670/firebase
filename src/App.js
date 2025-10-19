import "./App.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import { DataProvider } from "./context/DataContext.jsx";
import { auth } from "./firebase/config.js";
import MainRoute from "./routes/routes.js";
import { BrowserRouter } from "react-router";
function App() {
  console.log(auth);
  console.log("hello");

  return (
    <div className="App">
      <DataProvider>
        <AuthProvider>
          <BrowserRouter>
            <MainRoute />
          </BrowserRouter>
        </AuthProvider>
      </DataProvider>
    </div>
  );
}

export default App;
