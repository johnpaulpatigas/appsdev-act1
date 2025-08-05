// src/App.jsx
import Footer from "./components/Footer";
import Header from "./components/Header";
import Profile from "./components/Profile";

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Profile />
      </main>
      <Footer />
    </div>
  );
}

export default App;
