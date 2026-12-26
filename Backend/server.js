
// require("dotenv").config()
// const app = require("./src/app")

// const connectToDB = require("./src/config/database")
// connectToDB()
// app.listen(3000, () => {
//   console.log("Server is running on port 3000")
// })






// require("dotenv").config();

// const dns = require("dns");

// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// async function startServer() {
//   try {
//     // Check DNS before connecting to MongoDB
//     const records = await dns.promises.resolveSrv(
//       "_mongodb._tcp.interview-ai-cluter.mr97xmi.mongodb.net"
//     );

//     console.log("DNS Records Found:", records.length);

//     const app = require("./src/app");
//     const connectToDB = require("./src/config/database");

//     await connectToDB();

//     app.listen(3000, () => {
//       console.log("Server is running on port 3000");
//     });
//   } catch (error) {
//     console.error("Startup Error:", error);
//   }
// }

// startServer();
















require("dotenv").config();

const dns = require("dns");

const dnsServers = process.env.DNS_SERVERS
  .split(",");

dns.setServers(dnsServers);

const app = require("./src/app");
const connectToDB = require("./src/config/database");

async function startServer() {
  try {
    await connectToDB();

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
}

startServer();
