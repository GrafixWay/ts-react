import { useState } from "react";
import "./App.css";
import OrderCard from "./OrderCard/OrderCard";

export default function App() {
  const [picked, setPicked] = useState("Заказ не выбран");
  const [lastNote, setLastNote] = useState("");
  const [nameNote, setNameNote] = useState("");
  return (
    <>
      <div className="order-list">
        <p className="order-list__picked">{picked}</p>
        <p className="order-list__lastnote">
          {lastNote
            ? `Последняя запись в ${nameNote}: ${lastNote}`
            : "Пока заметок нет"}
        </p>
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
    </>
  );
}
