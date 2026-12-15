
import React, { useState } from "react";
import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useParams
} from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 55000, description: "Powerful laptop for work and study." },
  { id: 2, name: "Smartphone", price: 25000, description: "Modern smartphone with excellent features." },
  { id: 3, name: "Headphones", price: 1500, description: "Wireless headphones with clear sound." },
  { id: 4, name: "Keyboard", price: 1200, description: "Comfortable computer keyboard." },
  { id: 5, name: "Mouse", price: 800, description: "Wireless optical mouse." },
  { id: 6, name: "Monitor", price: 12000, description: "Full HD computer monitor." },
  { id: 7, name: "Smart Watch", price: 3000, description: "Smart watch with fitness features." },
  { id: 8, name: "Speaker", price: 2200, description: "Portable Bluetooth speaker." }
];

const subjects = ["React JS", "JavaScript", "HTML & CSS"];

const questions = [
  { q: "Which hook is used to manage state in React?", options: ["useEffect", "useState", "useRef"], answer: "useState" },
  { q: "Which language is used to style web pages?", options: ["HTML", "CSS", "Java"], answer: "CSS" },
  { q: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JSON XML"], answer: "JavaScript XML" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [examLoggedIn, setExamLoggedIn] = useState(false);
  const [examSubject, setExamSubject] = useState("");
  const [examScore, setExamScore] = useState(null);
  const [answers, setAnswers] = useState({});
  const [taskLoggedIn, setTaskLoggedIn] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete React assignment", completed: false },
    { id: 2, title: "Study JavaScript", completed: false }
  ]);

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1>Frontend Development Lab</h1>
        <nav style={styles.nav}>
          <Link to="/college">College</Link>
          <Link to="/shop">E-Commerce</Link>
          <Link to="/exam">Examination</Link>
          <Link to="/tasks">Task Manager</Link>
        </nav>
      </header>

      <main style={styles.main}>
        <Routes>
          {/* PRACTICAL 1: COLLEGE WEBSITE */}
          <Route path="/college" element={<CollegeLayout />}>
            <Route index element={<CollegePage title="Welcome to Techno India University" text="Explore our university, academic programs and campus life." />} />
            <Route path="about" element={<CollegePage title="About Us" text="Techno India University provides quality education and learning opportunities." />} />
            <Route path="courses" element={<CollegePage title="Our Courses" text="Explore BCA, BBA, B.Tech and other academic programs." />} />
            <Route path="admissions" element={<CollegePage title="Admissions" text="Admissions are open. Contact our admission department for details." />} />
            <Route path="contact" element={<CollegePage title="Contact Us" text="Email: info@technoindiauniversity.ac.in | Phone: 9876543210" />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* PRACTICAL 2: E-COMMERCE */}
          <Route path="/shop" element={<Shop cart={cart} setCart={setCart} />}>
            <Route index element={<ProductList />} />
            <Route path="products/:id" element={<ProductDetails cart={cart} setCart={setCart} />} />
            <Route path="cart" element={<Cart cart={cart} setCart={setCart} />} />
            <Route path="checkout" element={<Checkout cart={cart} />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* PRACTICAL 3: ONLINE EXAMINATION */}
          <Route path="/exam" element={<ExamHome loggedIn={examLoggedIn} setLoggedIn={setExamLoggedIn} />} />
          <Route path="/exam/dashboard" element={
            examLoggedIn
              ? <ExamDashboard setSubject={setExamSubject} />
              : <Navigate to="/exam" />
          } />
          <Route path="/exam/instructions" element={
            examLoggedIn
              ? <ExamInstructions subject={examSubject} />
              : <Navigate to="/exam" />
          } />
          <Route path="/exam/test" element={
            examLoggedIn
              ? <ExamTest answers={answers} setAnswers={setAnswers} setScore={setExamScore} />
              : <Navigate to="/exam" />
          } />
          <Route path="/exam/result" element={
            examLoggedIn
              ? <ExamResult score={examScore} logout={() => {
                  setExamLoggedIn(false);
                  setExamScore(null);
                  setAnswers({});
                }} />
              : <Navigate to="/exam" />
          } />

          {/* PRACTICAL 4: TASK MANAGER */}
          <Route path="/tasks" element={
            <TaskLogin loggedIn={taskLoggedIn} setLoggedIn={setTaskLoggedIn} />
          } />
          <Route path="/tasks/dashboard" element={
            taskLoggedIn
              ? <TaskDashboard tasks={tasks} />
              : <Navigate to="/tasks" />
          } />
          <Route path="/tasks/list" element={
            taskLoggedIn
              ? <TaskList tasks={tasks} setTasks={setTasks} />
              : <Navigate to="/tasks" />
          } />
          <Route path="/tasks/add" element={
            taskLoggedIn
              ? <AddTask tasks={tasks} setTasks={setTasks} />
              : <Navigate to="/tasks" />
          } />
          <Route path="/tasks/details/:id" element={
            taskLoggedIn
              ? <TaskDetails tasks={tasks} />
              : <Navigate to="/tasks" />
          } />
          <Route path="/tasks/completed" element={
            taskLoggedIn
              ? <CompletedTasks tasks={tasks} />
              : <Navigate to="/tasks" />
          } />

          <Route path="/" element={<Navigate to="/college" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

// COLLEGE WEBSITE COMPONENTS

function CollegeLayout() {
  const { Outlet } = require("react-router-dom");
  return (
    <div>
      <h2>Techno India University</h2>
      <nav style={styles.subnav}>
        <Link to="/college">Home</Link>
        <Link to="/college/about">About Us</Link>
        <Link to="/college/courses">Courses</Link>
        <Link to="/college/admissions">Admissions</Link>
        <Link to="/college/contact">Contact</Link>
      </nav>
      <Outlet />
    </div>
  );
}

function CollegePage({ title, text }) {
  return (
    <section style={styles.card}>
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

// E-COMMERCE COMPONENTS

function Shop({ cart }) {
  return (
    <div>
      <h2>Online Shopping Store</h2>
      <nav style={styles.subnav}>
        <Link to="/shop">Products</Link>
        <Link to="/shop/cart">Cart ({cart.length})</Link>
      </nav>
      <OutletShop />
    </div>
  );
}

function OutletShop() {
  const { Outlet } = require("react-router-dom");
  return <Outlet />;
}

function ProductList() {
  return (
    <div style={styles.grid}>
      {products.map((product) => (
        <div style={styles.card} key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price.toLocaleString("en-IN")}</p>
          <Link to={`/shop/products/${product.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

function ProductDetails({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <NotFound />;

  function addToCart() {
    const found = cart.find((item) => item.id === product.id);

    if (found) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  return (
    <section style={styles.card}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>₹{product.price.toLocaleString("en-IN")}</h3>
      <button style={styles.button} onClick={addToCart}>Add to Cart</button>
      <button style={styles.button} onClick={() => navigate("/shop")}>Back to Products</button>
    </section>
  );
}

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  function update(id, quantity) {
    if (quantity < 1) {
      setCart(cart.filter((item) => item.id !== id));
    } else {
      setCart(cart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section style={styles.card}>
      <h2>Shopping Cart</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      {cart.map((item) => (
        <div key={item.id}>
          <p>{item.name} - ₹{item.price} × {item.quantity}</p>
          <button style={styles.button} onClick={() => update(item.id, item.quantity + 1)}>+</button>
          <button style={styles.button} onClick={() => update(item.id, item.quantity - 1)}>-</button>
          <button style={styles.button} onClick={() => update(item.id, 0)}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
      <button style={styles.button} onClick={() => navigate("/shop")}>Continue Shopping</button>
      {cart.length > 0 && (
        <button style={styles.button} onClick={() => navigate("/shop/checkout")}>Checkout</button>
      )}
    </section>
  );
}

function Checkout({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const navigate = useNavigate();

  return (
    <section style={styles.card}>
      <h2>Checkout</h2>
      <p>Items: {cart.length}</p>
      <h3>Grand Total: ₹{total.toLocaleString("en-IN")}</h3>
      <p>This is a demonstration checkout. No real payment is taken.</p>
      <button style={styles.button} onClick={() => navigate("/shop")}>Back to Products</button>
    </section>
  );
}

// ONLINE EXAMINATION COMPONENTS

function ExamHome({ loggedIn, setLoggedIn }) {
  const navigate = useNavigate();

  return (
    <section style={styles.card}>
      <h2>Online Examination Portal</h2>
      <p>Login to access your examination dashboard.</p>
      <button style={styles.button} onClick={() => {
        setLoggedIn(true);
        navigate("/exam/dashboard");
      }}>
        Mock Login
      </button>
      {loggedIn && <p>You are logged in.</p>}
    </section>
  );
}

function ExamDashboard({ setSubject }) {
  const navigate = useNavigate();

  return (
    <section style={styles.card}>
      <h2>Examination Dashboard</h2>
      <h3>Available Subjects</h3>
      {subjects.map((subject) => (
        <button key={subject} style={styles.button} onClick={() => {
          setSubject(subject);
          navigate("/exam/instructions");
        }}>
          {subject}
        </button>
      ))}
    </section>
  );
}

function ExamInstructions({ subject }) {
  const navigate = useNavigate();

  return (
    <section style={styles.card}>
      <h2>Exam Instructions</h2>
      <p>Subject: {subject || "React JS"}</p>
      <p>There are 3 multiple-choice questions.</p>
      <p>Select one answer for each question and submit the exam.</p>
      <button style={styles.button} onClick={() => navigate("/exam/test")}>Start Exam</button>
    </section>
  );
}

function ExamTest({ answers, setAnswers, setScore }) {
  const navigate = useNavigate();

  function submitExam() {
    const score = questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;

    setScore(score);
    navigate("/exam/result");
  }

  return (
    <section style={styles.card}>
      <h2>Online Examination</h2>
      {questions.map((question, index) => (
        <div key={index}>
          <h3>{index + 1}. {question.q}</h3>
          {question.options.map((option) => (
            <label key={option} style={{ display: "block", margin: "8px" }}>
              <input
                type="radio"
                name={`question-${index}`}
                checked={answers[index] === option}
                onChange={() => setAnswers({ ...answers, [index]: option })}
              />
              {" "}{option}
            </label>
          ))}
        </div>
      ))}
      <button style={styles.button} onClick={submitExam}>Submit Exam</button>
    </section>
  );
}

function ExamResult({ score, logout }) {
  return (
    <section style={styles.card}>
      <h2>Examination Result</h2>
      <h3>Your Score: {score ?? 0} / {questions.length}</h3>
      <button style={styles.button} onClick={logout}>Logout</button>
    </section>
  );
}

// TASK MANAGER COMPONENTS

function TaskLogin({ loggedIn, setLoggedIn }) {
  const navigate = useNavigate();

  return (
    <section style={styles.card}>
      <h2>Task Manager Login</h2>
      <p>Use the mock login to access your tasks.</p>
      <button style={styles.button} onClick={() => {
        setLoggedIn(true);
        navigate("/tasks/dashboard");
      }}>
        Login
      </button>
      {loggedIn && <p>You are logged in.</p>}
    </section>
  );
}

function TaskDashboard({ tasks }) {
  return (
    <section style={styles.card}>
      <h2>Task Manager Dashboard</h2>
      <p>Total Tasks: {tasks.length}</p>
      <p>Completed: {tasks.filter((task) => task.completed).length}</p>
      <p>Pending: {tasks.filter((task) => !task.completed).length}</p>
      <TaskNavigation />
    </section>
  );
}

function TaskNavigation() {
  const navigate = useNavigate();

  return (
    <div>
      <button style={styles.button} onClick={() => navigate("/tasks/list")}>Tasks</button>
      <button style={styles.button} onClick={() => navigate("/tasks/add")}>Add Task</button>
      <button style={styles.button} onClick={() => navigate("/tasks/completed")}>Completed Tasks</button>
    </div>
  );
}

function TaskList({ tasks, setTasks }) {
  const navigate = useNavigate();

  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  return (
    <section style={styles.card}>
      <h2>All Tasks</h2>
      {tasks.map((task) => (
        <div key={task.id}>
          <p>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            {" "}{task.title}
          </p>
          <button style={styles.button} onClick={() => navigate(`/tasks/details/${task.id}`)}>Details</button>
        </div>
      ))}
      <TaskNavigation />
    </section>
  );
}

function AddTask({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  function add() {
    if (!title.trim()) return;

    setTasks([...tasks, {
      id: Date.now(),
      title: title.trim(),
      completed: false
    }]);

    navigate("/tasks/list");
  }

  return (
    <section style={styles.card}>
      <h2>Add New Task</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task name"
      />
      <button style={styles.button} onClick={add}>Add Task</button>
      <TaskNavigation />
    </section>
  );
}

function TaskDetails({ tasks }) {
  const { id } = useParams();
  const task = tasks.find((item) => item.id === Number(id));

  if (!task) return <NotFound />;

  return (
    <section style={styles.card}>
      <h2>Task Details</h2>
      <p>Task: {task.title}</p>
      <p>Status: {task.completed ? "Completed" : "Pending"}</p>
      <TaskNavigation />
    </section>
  );
}

function CompletedTasks({ tasks }) {
  return (
    <section style={styles.card}>
      <h2>Completed Tasks</h2>
      {tasks.filter((task) => task.completed).map((task) => (
        <p key={task.id}>{task.title}</p>
      ))}
      <TaskNavigation />
    </section>
  );
}

// 404 PAGE

function NotFound() {
  return (
    <section style={styles.card}>
      <h2>404 - Page Not Found</h2>
      <p>The page or item you are looking for does not exist.</p>
      <Link to="/college">Return Home</Link>
    </section>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "#eef2f7",
    fontFamily: "Arial, sans-serif",
    color: "#222"
  },
  header: {
    background: "#17365d",
    color: "white",
    padding: "20px",
    textAlign: "center"
  },
  nav: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "18px",
    marginTop: "15px"
  },
  subnav: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    padding: "15px",
    background: "#dce6f1"
  },
  main: {
    maxWidth: "1000px",
    margin: "auto",
    padding: "20px"
  },
  card: {
    background: "white",
    padding: "22px",
    margin: "20px 0",
    borderRadius: "10px",
    boxShadow: "0 2px 8px #ccc"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px"
  },
  button: {
    background: "#2457a6",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "10px 15px",
    margin: "5px",
    cursor: "pointer"
  }
};

export default App;
