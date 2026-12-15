
import React, { useState } from "react";

function App() {
  // PROGRAM 1: Promise - Student Data
  const [student, setStudent] = useState("");
  const [studentLoading, setStudentLoading] = useState(false);

  function fetchStudent() {
    setStudent("");
    setStudentLoading(true);

    new Promise((resolve) => {
      setTimeout(() => resolve("Pallabi Prasad"), 2000);
    }).then((name) => {
      setStudent(name);
      setStudentLoading(false);
    });
  }

  // PROGRAM 2: setTimeout
  const [processMessage, setProcessMessage] = useState("");

  function processOperation() {
    setProcessMessage("Processing...");

    setTimeout(() => {
      setProcessMessage("Operation Completed");
    }, 3000);
  }

  // PROGRAM 3: Async/Await
  const [asyncMessage, setAsyncMessage] = useState("");
  const [asyncLoading, setAsyncLoading] = useState(false);

  async function runAsync() {
    setAsyncLoading(true);
    setAsyncMessage("");

    const promise = new Promise((resolve) => {
      setTimeout(() => resolve("Promise completed successfully!"), 2000);
    });

    const result = await promise;
    setAsyncMessage(result);
    setAsyncLoading(false);
  }

  // PROGRAM 4: Fetch User API
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState("");

  async function fetchUser() {
    setUserLoading(true);
    setUserError("");

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );

      if (!response.ok) {
        throw new Error("Unable to fetch user");
      }

      const data = await response.json();
      setUser(data);
    } catch (error) {
      setUserError("Error fetching user information.");
      setUser(null);
    } finally {
      setUserLoading(false);
    }
  }

  // PROGRAM 5: Promise Login
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  function login() {
    setLoginMessage("Checking login details...");

    const loginPromise = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === "admin" && password === "1234") {
          resolve("Login Successful!");
        } else {
          reject("Invalid username or password!");
        }
      }, 1000);
    });

    loginPromise
      .then((message) => setLoginMessage(message))
      .catch((message) => setLoginMessage(message));
  }

  // PROGRAM 6: Weather Dashboard
  const [city, setCity] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  async function fetchWeather(e) {
    e.preventDefault();

    if (!apiKey.trim()) {
      setWeatherError("Please enter your OpenWeatherMap API key.");
      return;
    }

    if (!city.trim()) {
      setWeatherError("Please enter a city name.");
      return;
    }

    setWeatherLoading(true);
    setWeatherError("");
    setWeather(null);

    try {
      const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(apiKey)}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Weather information unavailable.");
      }

      setWeather(data);
    } catch (error) {
      setWeatherError(error.message);
    } finally {
      setWeatherLoading(false);
    }
  }

  function formatTime(timestamp, timezone) {
    return new Date((timestamp + timezone) * 1000)
      .toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC"
      });
  }

  // PROGRAM 7: Online Shopping Cart
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Headphones", price: 1500 },
    { id: 3, name: "Keyboard", price: 2000 },
    { id: 4, name: "Mouse", price: 800 }
  ];

  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }

    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity } : item
    ));
  }

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discount =
    couponApplied && coupon.trim().toUpperCase() === "SAVE10"
      ? subtotal * 0.10
      : 0;

  const gst = (subtotal - discount) * 0.18;
  const grandTotal = subtotal - discount + gst;

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === "SAVE10") {
      setCouponApplied(true);
    } else {
      setCouponApplied(false);
      alert("Invalid coupon code");
    }
  }

  const sectionStyle = {
    background: "#ffffff",
    padding: "20px",
    margin: "20px 0",
    borderRadius: "10px",
    boxShadow: "0 2px 8px #cccccc"
  };

  const buttonStyle = {
    padding: "10px 15px",
    margin: "5px",
    background: "#2457a6",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  };

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f1f4f9",
      padding: "20px",
      maxWidth: "1000px",
      margin: "auto"
    }}>

      <h1 style={{ textAlign: "center", color: "#19365f" }}>
        Frontend Development Lab - Assignment 6
      </h1>

      {/* PROGRAM 1 */}
      <section style={sectionStyle}>
        <h2>1. Student Data using Promise</h2>
        <button style={buttonStyle} onClick={fetchStudent}>
          Fetch Student Data
        </button>
        {studentLoading && <p>Loading student data...</p>}
        {student && <h3>Student Name: {student}</h3>}
      </section>

      {/* PROGRAM 2 */}
      <section style={sectionStyle}>
        <h2>2. Asynchronous Operation using setTimeout</h2>
        <button style={buttonStyle} onClick={processOperation}>
          Start Operation
        </button>
        <h3>{processMessage}</h3>
      </section>

      {/* PROGRAM 3 */}
      <section style={sectionStyle}>
        <h2>3. Async/Await Promise</h2>
        <button
          style={buttonStyle}
          onClick={runAsync}
          disabled={asyncLoading}
        >
          Run Async Operation
        </button>
        {asyncLoading && <p>Loading...</p>}
        {asyncMessage && <h3>{asyncMessage}</h3>}
      </section>

      {/* PROGRAM 4 */}
      <section style={sectionStyle}>
        <h2>4. Fetch User Information using API</h2>
        <button
          style={buttonStyle}
          onClick={fetchUser}
          disabled={userLoading}
        >
          Fetch User
        </button>

        {userLoading && <p>Loading user information...</p>}
        {userError && <p>{userError}</p>}

        {user && (
          <div>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
          </div>
        )}
      </section>

      {/* PROGRAM 5 */}
      <section style={sectionStyle}>
        <h2>5. Login using Promise</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button style={buttonStyle} onClick={login}>
          Login
        </button>

        <h3>{loginMessage}</h3>

        <p>Demo username: admin</p>
        <p>Demo password: 1234</p>
      </section>

      {/* PROGRAM 6 */}
      <section style={sectionStyle}>
        <h2>6. Weather Dashboard using API</h2>

        <form onSubmit={fetchWeather}>
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <br /><br />

          <input
            type="password"
            placeholder="Enter OpenWeatherMap API key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />

          <br /><br />

          <button
            style={buttonStyle}
            type="submit"
            disabled={weatherLoading}
          >
            Search Weather
          </button>
        </form>

        {weatherLoading && <p>Loading weather...</p>}
        {weatherError && <p>{weatherError}</p>}

        {weather && (
          <div>
            <h3>{weather.name}, {weather.sys.country}</h3>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="Weather icon"
            />

            <p>Temperature: {weather.main.temp} °C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
            <p>Weather: {weather.weather[0].description}</p>
            <p>
              Sunrise: {formatTime(weather.sys.sunrise, weather.timezone)}
            </p>
            <p>
              Sunset: {formatTime(weather.sys.sunset, weather.timezone)}
            </p>
          </div>
        )}
      </section>

      {/* PROGRAM 7 */}
      <section style={sectionStyle}>
        <h2>7. Online Shopping Cart</h2>

        <h3>Product List</h3>

        {products.map((product) => (
          <div key={product.id} style={{
            padding: "10px",
            borderBottom: "1px solid #dddddd"
          }}>
            <strong>{product.name}</strong>
            <p>Price: ₹{product.price.toLocaleString("en-IN")}</p>
            <button
              style={buttonStyle}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}

        <h3>Shopping Cart</h3>

        {cart.length === 0 && <p>Your cart is empty.</p>}

        {cart.map((item) => (
          <div key={item.id} style={{
            padding: "10px",
            borderBottom: "1px solid #dddddd"
          }}>
            <strong>{item.name}</strong>
            <p>Price: ₹{item.price.toLocaleString("en-IN")}</p>
            <p>Quantity: {item.quantity}</p>

            <button
              style={buttonStyle}
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              +
            </button>

            <button
              style={buttonStyle}
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              -
            </button>

            <button
              style={buttonStyle}
              onClick={() => removeFromCart(item.id)}
            >
              Remove Item
            </button>
          </div>
        ))}

        <h3>Apply Coupon</h3>

        <input
          type="text"
          placeholder="Enter SAVE10"
          value={coupon}
          onChange={(e) => {
            setCoupon(e.target.value);
            setCouponApplied(false);
          }}
        />

        <button style={buttonStyle} onClick={applyCoupon}>
          Apply Coupon
        </button>

        {couponApplied && <p>10% discount applied!</p>}

        <hr />

        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>Discount: ₹{discount.toFixed(2)}</p>
        <p>GST (18%): ₹{gst.toFixed(2)}</p>

        <h2>Grand Total: ₹{grandTotal.toFixed(2)}</h2>
      </section>

      <h3 style={{ textAlign: "center" }}>
        End of Assignment 6
      </h3>

    </div>
  );
}

export default App;
