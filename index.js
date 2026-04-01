const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const mongoose = require('mongoose')
const Contact = require('./models/contacts.models');
//DataBase Connection
mongoose.connect('mongodb://127.0.0.1:27017/contacts-crud').then(()=>{
    console.log("db has been connected")
})
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'))


// Home Page
app.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find(); // MongoDB se data
    res.render("home", { contacts  });
  } catch (err) {
    console.log(err.message);
    res.send("Error fetching data");
  }
});

// Add Contact Page
app.get("/add", (req, res) => {
  res.render("add-contact");
});

// Add Contact POST
app.post("/add", async (req, res) => {
  const { name, phone, email } = req.body;

  await Contact.create({ name, phone, email });

  res.redirect("/");
});

// Show Single Contact
app.get("/contact/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.send("Contact not found");
    }

    res.render("show-contact", { contact });

  } catch (err) {
    console.log(err.message);
    res.send(err.message);
  }
});
// Update Page
app.get("/edit/:id", async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  res.render("update-contact", { contact });
});

// Update POST db mei change karne k liye  
app.post("/edit/:id", async (req, res) => {
  await Contact.findByIdAndUpdate(req.params.id, {
    name: req.body.name,
    phone: req.body.phone,
    email: req.body.email
  });

  res.redirect("/");
});

// Delete
app.get("/delete/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.redirect("/");
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});