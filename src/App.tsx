import { useState } from "react";
import "./App.css";
import OrderCard from "./OrderCard/OrderCard";
import Posts from "./Posts/Posts";
import Reset from "./Reset/Reset";

export default function App() {
  const [picked, setPicked] = useState("");
  const [lastNote, setLastNote] = useState("");
  const [nameNote, setNameNote] = useState("");
  const handleReset = () => {
    setLastNote("");
    setNameNote("");
    setPicked("");
  };
  return (
    <>
      <div className="order-text">
        <p className="order-text__picked">
          {picked ? picked : "Заказ не выбран"}
        </p>
        <p className="order-text__last-note">
          {lastNote
            ? `Последняя запись в ${nameNote}: ${lastNote}`
            : "Пока заметок нет"}
        </p>
      </div>
      <Reset title="Сбросить" onReset={handleReset} />
      <div className="order-list">
        <OrderCard
          nameOrder="Лендинг"
          nameCustomer="Boris"
          price={30000}
          orderStatus="in-development"
          onPick={setPicked}
          onNote={setLastNote}
          onSetNote={setNameNote}
        />
        <OrderCard
          nameOrder="Каталог"
          price={50000}
          orderStatus="new"
          onPick={setPicked}
          onNote={setLastNote}
          onSetNote={setNameNote}
        />
      </div>
      <Posts />
    </>
  );
}
