import { useState } from "react";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  const [currentPage, setCurrentPage] = useState("login");

  return (
    <>
      {currentPage === "login" && (
        <Login onForgotPassword={() => setCurrentPage("forgot-password")} />
      )}
      {currentPage === "forgot-password" && (
        <ForgotPassword onBackToLogin={() => setCurrentPage("login")} />
      )}
    </>
  );
}

export default App;