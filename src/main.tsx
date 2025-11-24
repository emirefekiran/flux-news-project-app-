import { createRoot } from "react-dom/client";
import { useState } from "react";
import App from "./App.tsx";
import { SplashScreen } from "./components/SplashScreen";
import "./index.css";
import "./lib/i18n";

const Root = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      {!showSplash && <App />}
    </>
  );
};

createRoot(document.getElementById("root")!).render(<Root />);
