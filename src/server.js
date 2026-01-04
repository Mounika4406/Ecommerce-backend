import "dotenv/config";  
 // 🔥 MUST BE FIRST LINE
 import "./jobs/releaseExpiredReservations.js";


import app from "./app.js";

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
