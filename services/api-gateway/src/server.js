const app = require("./app");
const { connectDB } = require("./config/db");

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`🚀 Service running on port ${PORT}`));
  } catch (error) {
    console.error("❌ Startup failure", error);
    process.exit(1);
  }
})();
