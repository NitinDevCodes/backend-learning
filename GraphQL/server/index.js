
const express = require('express');
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express4");
const cors = require('cors');
const axios = require('axios');

async function startServer() {
    const app = express();

    const server = new ApolloServer({
        typeDefs: `
            type Todo {
                id: ID!
                title: String!
                completed: Boolean
            }

            type Query {
                getTodos: [Todo]
            }
        `,
        resolvers: {
            Query: {
                getTodos: async()=> (await axios.get('https://jsonplaceholder.typicode.com/todos')).data,
            }
        }
    });

    await server.start();

    app.use(cors());
    app.use(express.json());

    app.use("/graphql", expressMiddleware(server));

    app.listen(8000, () => console.log("Server started at PORT 8000"));
}

startServer();