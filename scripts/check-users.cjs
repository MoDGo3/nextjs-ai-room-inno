require("dotenv").config();
const mariadb = require("mariadb");
const url = process.env.DATABASE_URL.replace(/^mysql:/, "mariadb:");
mariadb
  .createConnection(url)
  .then((conn) => conn.query("SELECT id, email, emailVerified FROM user"))
  .then((r) => {
    console.log(JSON.stringify(r));
    process.exit(0);
  })
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
