const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const connection = require("./database/database");
const Question = require("./database/Question");
const Answer = require("./database/Answer");

connection
    .authenticate()
    .then(() => {
        console.log("Database connection established");
    })
    .catch((err) => {
        console.log(`Database connection error: ${err}`);
    });

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// List all questions
app.get("/", (req, res) => {
    Question.findAll({ raw: true, order: [["id", "DESC"]] }).then((questions) => {
        res.render("index", { questions });
    });
});

// New question form
app.get("/ask", (req, res) => {
    res.render("ask");
});

// Create question
app.post("/questions/save", (req, res) => {
    let title = req.body.title;
    let description = req.body.description;

    Question.create({ title, description }).then(() => {
        res.redirect("/");
    });
});

// View question and its answers
app.get("/question/:id", (req, res) => {
    let id = req.params.id;

    Question.findOne({ where: { id } })
        .then((question) => {
            if (question != undefined) {
                Answer.findAll({
                    where: { questionId: question.id },
                    order: [["id", "DESC"]],
                }).then((answers) => {
                    res.render("question", { question, answers });
                });
            } else {
                res.redirect("/");
            }
        })
        .catch(() => {
            res.redirect("/");
        });
});

// Submit an answer
app.post("/answers/save", (req, res) => {
    let body = req.body.body;
    let questionId = req.body.questionId;

    Answer.create({ body, questionId }).then(() => {
        res.redirect("/question/" + questionId);
    });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
