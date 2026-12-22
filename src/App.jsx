import { useState, useRef, useEffect } from "react";
import items from "./data";
function Booking({ stay, close }) {
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(stay ? "1" : "18:00");
  const [guests, setGuests] = useState("2");
  const [preview, setPreview] = useState(false);
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const min = now.toISOString().slice(0, 10);
  return (
    <>
      <h3>{stay?.name || "Table at Tavola"}</h3>
      {preview ? (
        <>
          <p>
            {date} · {duration}
            {stay ? " night(s)" : ""} · {guests} guest(s)
          </p>
          {stay && <p>Stay total · ${stay.price * duration}</p>}Demo complete.
          No reservation was sent.
          <button className="btn" onClick={close}>
            Done
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPreview(true);
          }}
        >
          <label>
            {stay ? "Arrival" : "Dinner date"}
            <input
              required
              type="date"
              min={min}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            {stay ? "Nights" : "Time"}
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              {(stay ? [1, 2, 3, 4, 5, 6, 7] : ["18:00", "19:30", "21:00"]).map(
                (n) => (
                  <option key={n}>{n}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Guests
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          {stay && <b>Stay total · ${stay.price * duration}</b>}
          <button className="btn">Preview reservation →</button>No live booking
          will be made.
        </form>
      )}
    </>
  );
}

export default function App() {
  const [view, setView] = useState(null);
  const dialog = useRef(null);
  const close = () => setView(null);
  useEffect(() => {
    if (view) dialog.current.showModal();
    else dialog.current.close();
  }, [view]);
  const [index, setIndex] = useState(0);
  return (
    <>
      <header className="flex items-center justify-between gap-5">
        <a href="#" className="logo">
          Tavola
        </a>
        <nav className="flex items-center justify-between gap-5 max-[851px]:hidden">
          <a href="#menu">Menu</a>
          <button onClick={() => setView("info")}>Our kitchen</button>
          <a href="#visit">Visit us</a>
        </nav>
        <button className="btn" onClick={() => setView("book")}>
          Book a table ↗
        </button>
      </header>
      <main>
        <div>
          <small>✳ &nbsp; Trattoria · Bandra, Mumbai &nbsp; ✳</small>
          <h1>
            Fresh pasta.
            <br />
            <i>Slow nights.</i>
          </h1>
          <p>
            Hand-rolled ribbons of pasta, a wood-fired oven and a table full of
            friends.
          </p>
          <button className="btn" onClick={() => setView("book")}>
            Reserve a table
          </button>
          <a href="#menu">View menu ↓</a>
        </div>
        <img src="./photo0.webp" alt="Fresh pappardelle with ragù" />
      </main>
      <section id="menu">
        <h2>From our kitchen</h2>
        <div className="grid grid-cols-1 min-[531px]:grid-cols-2 min-[851px]:grid-cols-4 gap-9 min-[531px]:gap-[22px] mt-[38px]">
          {items.map((item, i) => (
            <article key={item.name} className="group">
              <img
                className="w-full aspect-square object-cover mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                src={item.image}
                alt={item.name}
              />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <button
                onClick={() => {
                  setIndex(i);
                  setView("dish");
                }}
              >
                ₹{item.price} · Details +
              </button>
            </article>
          ))}
        </div>
      </section>
      <section id="visit">
        <h2>Join us in Bandra</h2>
        <p>
          14 Olive Lane, Bandra West, Mumbai
          <br />
          Every evening · 6 pm – 11 pm
        </p>
        <button className="btn" onClick={() => setView("book")}>
          Reserve a table
        </button>
      </section>
      <footer className="flex items-center justify-between gap-5">
        <a href="#">Tavola ↑</a>Portfolio demo · Fictional brand
      </footer>
      <dialog ref={dialog} onCancel={close} aria-label="Details">
        <button className="close" aria-label="Close" onClick={close}>
          ×
        </button>
        <small>Tavola / Demo</small>
        {view === "info" && (
          <>
            <h3>Our kitchen</h3>
            <p>
              In our little corner of Bandra, we roll fresh pasta each morning
              and fire pizzas to order. Dinner runs every evening, 6 pm to 11
              pm.
            </p>
          </>
        )}
        {view === "book" && <Booking close={close} />}
        {view === "dish" && (
          <>
            <h3>{items[index].name}</h3>
            <p>{items[index].description}</p>
            {items[index].allergens} · ₹{items[index].price}
          </>
        )}
      </dialog>
    </>
  );
}
