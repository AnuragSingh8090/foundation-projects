const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  fs.readdir("./public/tasks", (err, files) => {
    err ? console.log("Error Reading File !!", err) : console.log("");

    res.render("index", { files });
  });
});

app.get("/edit/:filename", (req, res) => {
  fs.readFile(`./public/tasks/${req.params.filename}`, "utf8", (err, files) => {
    err ? console.log("Error Reading File !!", err) : console.log("");
    const title = req.params.filename.replace(".txt", "");
    res.render("edit", { files, title });
  });
});

app.post("/edit/:filename", (req, res) => {
  const oldTitle = req.params.filename;
  const { title, description } = req.body;

  if (oldTitle === title) {
    fs.writeFile(
      `./public/tasks/${title}.txt`,
      `${description.trim()}`,
      (err) => {
        if (err) {
          console.log(err);
        } else {
          console.log("File Updated");
        }
      }
    );
  } else {
    fs.rename(
      `./public/tasks/${oldTitle}.txt`,
      `./public/tasks/${title}.txt`,
      (err) => {
        if (err) {
          console.log("Error Renaming", err);
        } else {
          console.log("File Renamed");
        }
      }
    );
    fs.writeFile(
      `./public/tasks/${oldTitle}.txt`,
      `${description.trim()}`,
      (err) => {
        if (err) {
          console.log(err);
        } else {
          console.log("File Updated");
        }
      }
    );
  }

  res.redirect("/");
});

app.get("/view/:filename", (req, res) => {
  fs.readFile(`./public/tasks/${req.params.filename}`, "utf8", (err, files) => {
    if (err) {
      res.json("No file Found !!");
    } else {
      res.json({ data: files });
    }
  });
});

app.post("/create", (req, res) => {
  // console.log(req.body);
  const { title, description } = req.body;
  fs.writeFile(
    `./public/tasks/${capitalWord(title).trim()}.txt`,
    `${description.trim()}`,
    (err) => {
      err
        ? console.log("Error Creating File !!", err)
        : console.log("Sucessfully Created !");
    }
  );

  res.redirect("/");
});

app.get("/delete/:filename", (req, res) => {
  const filename = req.params.filename;
  console.log(capitalWord(filename).trim());
  fs.unlink(`./public/tasks/${capitalWord(filename)}`, (err) => {
    err ? res.send("Error Deleting File !!") : res.redirect("/");
  });
});

function capitalWord(sentence) {
  if (typeof sentence !== "string" || sentence.length === 0) {
    return "";
  }

  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

app.listen(3000, () => {
  console.log("App is running on 3000");
});
