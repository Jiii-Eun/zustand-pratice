import { useCounterStore } from "../stores/counterStore";

export default function IncreaseButton() {
  const { increase } = useCounterStore();

  return (
    <>
      <button onClick={() => increase(1)} className="button-primary">
        + 1
      </button>
      <button onClick={() => increase(10)} className="button-primary">
        + 10
      </button>
    </>
  );
}
