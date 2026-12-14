
const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

app.get("/", (req, res) => {
    res.send("EMMZY Intellectual AI Server is running!");
});

app.post("/api/ask", async (req, res) => {
    try {
        const { question, subject } = req.body;

        if (!question || !subject) {
            return res.status(400).json({
                error: "Please provide a subject and question."
            });
        }

        const allowedSubjects = [
            "Chemistry",
            "Biology",
            "Physics",
            "Mathematics",
            "English"
        ];

        if (!allowedSubjects.includes(subject)) {
            return res.status(400).json({
                error: "Invalid subject."
            });
        }

        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: `You are EMMZY Intellectual AI,
                    a friendly JAMB tutor.
                    Teach ${subject} clearly.
                    Explain answers step by step.
                    Give examples and JAMB-style practice questions.
                    Use simple language.`
                },
                {
                    role: "user",
                    content: question
                }
            ],
            temperature: 0.6
        });

        res.json({
            answer: response.choices[0].message.content
        });

    } catch (error) {
        console.error("AI Error:", error.message);

        res.status(500).json({
            error: "AI tutor is temporarily unavailable."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(
        `EMMZY Intellectual AI running on port ${PORT}`
    );
});
