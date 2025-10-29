import express from "express";
import userModel from "./src/userModel.js";
const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/create", async (req, res) => {
  const { username, email, age, gender, authority, profile } = req.body;
  const user = await userModel.create({
    username,
    email,
    age,
    profile,
    gender,
    authority,
  });
  res.redirect("/");
});

app.get("/users", async (req, res) => {
  try {
    const users = await userModel.find();
    res.render("users", { users });
  } catch (err) {
    console.log("fetching data err", err);
  }
});

app.get("/delete/:userid", async (req, res) => {
  const userid = req.params.userid;
  const user = await userModel.findOneAndDelete({ _id: userid });
  res.redirect("/users");
});

app.get("/edit/:userid", async (req, res) => {
  const userid = req.params.userid;

  const user = await userModel.findOne({ _id: userid });
  res.render("edit", { user });
});

app.post("/edit/:userid", async (req, res) => {
  const userid = req.params.userid;
  const { username, email, age, gender, authority, profile } = req.body;
  const user = await userModel.findOneAndUpdate(
    { _id: userid },
    { username, email, age, gender, authority, profile },
    { new: true }
  );
  res.redirect("/users");
});

app.listen(3000, () => {
  console.log("App is running on port 3000");
});
