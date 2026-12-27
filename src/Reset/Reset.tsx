import "./Reset.css";
type ResetProps = {
  title: string;
  onReset: () => void;
};
export default function Reset({ title, onReset }: ResetProps) {
  return (
    <button className="reset__button" onClick={onReset}>
      {title}
    </button>
  );
}
