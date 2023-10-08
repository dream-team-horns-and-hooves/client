import { render } from "preact";
import "./style.css";
import { signal } from "@preact/signals";

const count = signal(0);

export function App() {
  return (
    <div>
      <section>Hello from ClipCraft client</section>
      <button class="button" onClick={() => count.value++}>
        {count}
      </button>
    </div>
  );
}

const root = document.getElementById("app");
if (root) {
  render(<App />, root);
}
