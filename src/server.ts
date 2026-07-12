import app from "./app";
import config from "./config";
import { prisma } from "./lib/prisma";

async function main() {
  const PORT = config.port;
  try {
    await prisma.$connect();
    console.log("Database is connected succesfully");
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  } catch (error) {
    console.log("server failed to start", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}
main();
