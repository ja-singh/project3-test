import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files
app.use(express.static("public"));

// Example API route
app.get("/api/hello", (req, res) => {
  res.send("Hello from your boba POS backend!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
