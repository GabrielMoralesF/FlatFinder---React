import "./App.css";

import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import Flats from "./components/Flats";

export default function App() {
  return (
    <div className="App">
      <HeaderComponent />
      <Flats />
      <FooterComponent />
    </div>
  );
}
