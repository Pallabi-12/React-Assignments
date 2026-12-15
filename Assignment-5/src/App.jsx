
import React, {
  useState,
  useEffect,
  useReducer,
  useContext,
  useRef,
  createContext
} from "react";

// THEME CONTEXT
const ThemeContext = createContext();

function ThemeChild() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div style={{
      padding: "15px",
      background: theme === "Light" ? "#eeeeee" : "#222222",
      color: theme === "Light" ? "#222222" : "white",
      borderRadius: "8px"
    }}>
      <h3>Current Theme: {theme}</h3>
      <button onClick={toggleTheme}>Change Theme</button>
    </div>
  );
}

// REDUCER FUNCTION
function marksReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return state + 5;
    case "REMOVE":
      return Math.max(0, state - 5);
    case "RESET":
      return 0;
    default:
      return state;
  }
}

function App() {

  // PROGRAM 1: useState Counter
  const [count, setCount] = useState(0);

  // PROGRAM 2: useEffect Document Title
  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);

  // PROGRAM 3: Fetch API
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchPosts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      const userPosts = data.filter(
        (post) => post.userId === 1
      );

      setPosts(userPosts);
    } catch (err) {
      setError("Unable to fetch posts. Please try again.");
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  // PROGRAM 4: useReducer Marks
  const [marks, dispatch] = useReducer(marksReducer, 0);

  // PROGRAM 5: useContext Theme
  const [theme, setTheme] = useState("Light");

  function toggleTheme() {
    setTheme((previous) =>
      previous === "Light" ? "Dark" : "Light"
    );
  }

  // PROGRAM 6: useRef Focus
  const inputRef = useRef(null);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{
        fontFamily: "Arial",
        padding: "20px",
        maxWidth: "1000px",
        margin: "auto",
        background: "#f5f6fa",
        color: "#222"
      }}>

        <h1 style={{ textAlign: "center" }}>
          Frontend Development Lab - Assignment 5
        </h1>

        <hr />

        {/* PROGRAM 1 */}
        <section>
          <h2>1. Counter using useState</h2>

          <h3>Current Count: {count}</h3>

          <button onClick={() => setCount(count + 1)}>
            Increment
          </button>

          <button onClick={() => setCount(count - 1)}>
            Decrement
          </button>

          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </section>

        <hr />

        {/* PROGRAM 2 */}
        <section>
          <h2>2. Counter using useEffect</h2>

          <h3>Current Count: {count}</h3>

          <p>
            Browser document title updates whenever the count changes.
          </p>

          <p>Current document title: {document.title}</p>
        </section>

        <hr />

        {/* PROGRAM 3 */}
        <section>
          <h2>3. Fetch Posts using Fetch API</h2>

          <button onClick={fetchPosts} disabled={loading}>
            {loading ? "Loading..." : "Fetch Posts Again"}
          </button>

          {loading && <p>Loading...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && posts.length === 0 && (
            <p>No posts found</p>
          )}

          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                background: post.id <= 5 ? "#b8f5b8" : "#fff3a6",
                padding: "12px",
                margin: "10px 0",
                borderRadius: "8px"
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </section>

        <hr />

        {/* PROGRAM 4 */}
        <section>
          <h2>4. Student Marks using useReducer</h2>

          <h3>Current Marks: {marks}</h3>

          <button onClick={() => dispatch({ type: "ADD" })}>
            Add 5 Marks
          </button>

          <button onClick={() => dispatch({ type: "REMOVE" })}>
            Remove 5 Marks
          </button>

          <button onClick={() => dispatch({ type: "RESET" })}>
            Reset Marks
          </button>
        </section>

        <hr />

        {/* PROGRAM 5 */}
        <section>
          <h2>5. Light / Dark Theme using useContext</h2>

          <ThemeChild />
        </section>

        <hr />

        {/* PROGRAM 6 */}
        <section>
          <h2>6. Auto Focus using useRef</h2>

          <input
            ref={inputRef}
            type="text"
            placeholder="Enter your name"
          />

          <button onClick={() => inputRef.current.focus()}>
            Focus Input
          </button>
        </section>

      </div>
    </ThemeContext.Provider>
  );
}

export default App;
