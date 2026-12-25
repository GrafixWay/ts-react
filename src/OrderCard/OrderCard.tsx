import { useState, type ChangeEvent, type SubmitEvent } from "react";
import "./OrderCard.css";
type OrderCardProps = {
  nameOrder: string;
  nameCustomer?: string;
  price: number;
  orderStatus: "new" | "in-development" | "finished";
  onPick: (value: string) => void;
  onNote: (value: string) => void;
  onSetNote: (value: string) => void;
};
type Note = {
  id: number;
  text: string;
};
export default function OrderCard({
  nameOrder,
  price,
  orderStatus,
  nameCustomer,
  onPick,
  onNote,
  onSetNote,
}: OrderCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim() !== "") {
      setNotes((prev) => [...prev, { id: Date.now(), text: text.trim() }]);
      setText("");
      onNote(text.trim());
      onSetNote(nameOrder);
    }
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  return (
    <section className={`order-card order-card--${orderStatus}`}>
      <button className="order-card__button" onClick={() => onPick(nameOrder)}>
        Выбрать
      </button>
      <h2 className="order-card__name-order">{nameOrder}</h2>
      {nameCustomer && (
        <p className="order-card__name-customer">{nameCustomer}</p>
      )}
      <p className="order-card__price">{price * quantity} Р</p>
      <p className="order-card__status">
        {orderStatus === "finished" && "Готов"}
        {orderStatus === "new" && "Новый"}
        {orderStatus === "in-development" && "В разработке"}
      </p>
      <p className="order-card__quantity">Количество: {quantity}</p>
      <div className="order-card__menu">
        <button
          disabled={quantity <= 1}
          className="order-card__button"
          onClick={() => setQuantity((prev) => prev - 1)}
        >
          -1
        </button>
        <button
          className="order-card__button"
          onClick={() => setQuantity((prev) => prev + 1)}
        >
          +1
        </button>
      </div>
      <form className="order-card__form" onSubmit={handleSubmit}>
        <input
          className="order-card__input"
          placeholder="Заметка"
          type="text"
          value={text}
          onChange={handleChange}
        />
        <button
          className="order-card__button"
          type="submit"
          disabled={text.trim() === ""}
        >
          Добавить заметку
        </button>
      </form>
      <ul className="order-card__list">
        {notes.map((note) => (
          <li className="order-card__item" key={note.id}>
            {note.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
