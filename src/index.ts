// Import Express Module and some Types
import express from "express";
import type { Request, Response } from "express";

// Create an instance of Express
const app = express();

// Define a route handler for the root path
app.get("/", (req: Request, res: Response) => {
  res.send("Hello from Express with TypeScript!");
});

// Start the server and listen on port 3000
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
