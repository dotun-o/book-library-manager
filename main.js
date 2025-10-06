import { join } from "node:path";
import express from "express";
import { graphqlHTTP } from "express-graphql";
import gqlSchema from "./gqlSchema.js";
import resolvers from "./resolvers.js";

const server = express();

server.use("/graphql", graphqlHTTP({
  schema: gqlSchema,
  rootValue: resolvers,
  graphiql: true
}));

server.get("/", (req, res) => {
  const indexPagePath = join(import.meta.dirname, "index.html");
  console.log(indexPagePath);

  res.setHeader("Content-Type", "text/html");
  res.status(200).sendFile(indexPagePath);
})

server.listen(12345, () => console.log("[GQL] Express server is running."));
