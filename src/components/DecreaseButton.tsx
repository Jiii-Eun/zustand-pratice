import { useCounterStore } from "../stores/counterStore";

export default function DecreaseButton() {
  const { count, decrease } = useCounterStore();

  const disabled = count === 1;

  return (
    <>
      <button
        onClick={() => decrease(1)}
        className="button-primary"
        disabled={disabled}
      >
        - 1
      </button>
      <button
        onClick={() => decrease(10)}
        className="button-primary"
        disabled={disabled}
      >
        - 10
      </button>
    </>
  );
}
