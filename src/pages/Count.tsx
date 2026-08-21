import { useCounterStore } from "../stores/counterStore";
import DecreaseButton from "../components/DecreaseButton";
import IncreaseButton from "../components/IncreaseButton";

export default function Count() {
  // const [count, setCount] = useState(0);

  const { count, reset } = useCounterStore();
  const disabled = count === 1;

  return (
    <>
      <section className="container">
        <div className="container-content">
          <h1 className="count-display">count: {count}</h1>
          <div className="container-buttons">
            <div className="container-buttons-group">
              <DecreaseButton />
              <IncreaseButton />
            </div>

            <button
              onClick={reset}
              className="button-primary reset-button"
              disabled={disabled}
            >
              Reset
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
