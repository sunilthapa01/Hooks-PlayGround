import React, { useState } from "react";
import Layout from "./components/Layout";
import UseStateDemo from "./components/hooks/UseStateDemo";
import UseEffectDemo from "./components/hooks/UseEffectDemo";
import UseRefDemo from "./components/hooks/UseRefDemo";
import UseReducerDemo from "./components/hooks/UseReducerDemo";
import UseContextDemo from "./components/hooks/UseContextDemo";
import UseMemoDemo from "./components/hooks/UseMemoDemo";
import UseCallbackDemo from "./components/hooks/UseCallbackDemo";
import CustomHooksDemo from "./components/hooks/CustomHooksDemo";
import { ThemeContext } from "./context/theme";

function App() {
  const [activeTab, setActiveTab] = useState("useState");

  const [darkTheme, setdarkTheme] = useState("dark");
  const [lightTheme, setlightTheme] = useState("light");

const AuthDetail = {
  "authContext": {
    "description": "Provides authenticated user data without heavy prop-drilling.",
    "user": {
      "name": "Sarah Connor",
      "email": "sarah.connor@example.com",
      "role": "Admin",
      "isLoggedIn": true
    }
  },
  "navbar": {
    "title": "Navbar Component",
    "welcomeMessage": "Welcome, Sunnu!",
    "avatar": "https://res.cloudinary.com/dkn6an4bw/image/upload/v1759847690/Baixe_Vetores_Imagens_Fotos_e_V%C3%ADdeos_Gratuitos_phx5sn.jpg",
    "actions": [
      {
        "type": "logout",
        "label": "Logout"
      }
    ]
  },
  "profile": {
    "title": "Profile Component",
    "details": {
      "email": "sarah.connor@example.com",
      "role": "Admin"
    }
  }
}
  // Simple router purely for switching static views
  const renderDemo = () => {
    switch (activeTab) {
      case "useState":
        return <UseStateDemo />;
      case "useEffect":
        return <UseEffectDemo />;
      case "useRef":
        return <UseRefDemo />;
      case "useReducer":
        return <UseReducerDemo />;
      case "useContext":
        return <UseContextDemo />;
      case "useMemo":
        return <UseMemoDemo />;
      case "useCallback":
        return <UseCallbackDemo />;
      case "customHooks":
        return <CustomHooksDemo />;
      default:
        return <UseStateDemo />;
    }
  };

  return (
    <ThemeContext.Provider
      value={{ darkTheme, setdarkTheme, lightTheme, setlightTheme ,AuthDetail}}
    >
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderDemo()}
      </Layout>
    </ThemeContext.Provider>
  );
}

export default App;
