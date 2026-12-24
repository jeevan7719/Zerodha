const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

if (!process.env.VERCEL) {
  const dns = require("dns");
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const passport = require("passport");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UsersModel } = require("./model/UsersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const isProd =
  process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.FRONTEND_URL,
  process.env.DASHBOARD_URL,
]
  .filter(Boolean)
  .map((origin) => origin.replace(/\/+$/, ""));

const app = express();
app.set("trust proxy", 1);

let dbConnectionPromise = null;
async function connectDB() {
  if (!uri) {
    throw new Error("MONGO_URL is missing in environment variables");
  }
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (!dbConnectionPromise) {
    dbConnectionPromise = mongoose.connect(uri).catch((err) => {
      dbConnectionPromise = null;
      throw err;
    });
  }
  return dbConnectionPromise;
}

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(bodyParser.json());

app.use(async (req, res, next) => {
  try {
    await connectDB();
    return next();
  } catch (err) {
    return res.status(500).json({ message: "Database connection failed." });
  }
});

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret-change-me",
    resave: false,
    saveUninitialized: false,
    store: uri
      ? MongoStore.create({
          mongoUrl: uri,
          ttl: 7 * 24 * 60 * 60,
        })
      : undefined,
    cookie: {
      httpOnly: true,
      sameSite: isProd ? "none" : "lax",
      secure: isProd,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

passport.use(UsersModel.createStrategy());
passport.serializeUser(UsersModel.serializeUser());
passport.deserializeUser(UsersModel.deserializeUser());

function requireAuth(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ message: "Unauthorized. Please log in." });
}

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Zerodha backend running" });
});

app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Username, email, and password are required." });
    }

    const newUser = new UsersModel({ username, email });
    const registeredUser = await UsersModel.register(newUser, password);

    req.login(registeredUser, (err) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      return res.status(201).json({
        message: "Signup successful",
        user: {
          id: registeredUser._id,
          username: registeredUser.username,
          email: registeredUser.email,
        },
      });
    });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

app.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res
        .status(401)
        .json({ message: info?.message || "Invalid username or password" });
    }
    req.login(user, (loginErr) => {
      if (loginErr) {
        return next(loginErr);
      }
      return res.json({
        message: "Login successful",
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      });
    });
  })(req, res, next);
});

app.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    return res.json({ message: "Logged out" });
  });
});

app.get("/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ authenticated: false, user: null });
  }
  return res.json({
    authenticated: true,
    user: {
      id: req.user._id,
      username: req.user.username,
      email: req.user.email,
    },
  });
});

app.get("/allHoldings", requireAuth, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/allPositions", requireAuth, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/allOrders", requireAuth, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ userId: req.user._id });
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/newOrder", requireAuth, async (req, res) => {
  try {
    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
      userId: req.user._id,
    });

    await newOrder.save();
    res.status(201).send("Order saved!");
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

if (require.main === module) {
  connectDB()
    .then(() => {
      console.log("DB started!");
      app.listen(PORT, () => {
        console.log(`App started on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error("DB connection error:", err.message);
      process.exit(1);
    });
}

module.exports = app;
