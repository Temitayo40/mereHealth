import app from "./app";
import { connectDb } from "./src/Config/connectDB";

connectDb();
export const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("Server running on port 3000");
});
