import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  type Query {
    getUser(id: ID!): User
    listUsers(limit: Int): [User!]!
  }
`;
// we can user pagination patterns https://graphql.org/learn/pagination/

const users = [
    { id: "1", name: "First user", email: "first_user@mail.com", age: 30 },
    { id: "2", name: "Second user", email: "second_user@mail.com", age: 40 },
    { id: "3", name: "third user", email: "third_user@mail.com", age: 25 }]


const getUserById = (id: string) => {
    return users.find((user) => user.id === id) ?? null;
};

const listUsersByLimit = (limit?: number) => {
    if (typeof limit !== 'number') return users;
    return users.slice(0, limit);
};

export const resolvers = {
    Query: {
        getUser: (_: unknown, args: { id: string }, _context: unknown, _info: unknown) =>
            getUserById(args.id),
        listUsers: (_: unknown, args: { limit?: number }, _context: unknown, _info: unknown) =>
            listUsersByLimit(args.limit),
    },
};

async function startServer() {
    const server = new ApolloServer({ typeDefs, resolvers });

    const { url } = await startStandaloneServer(server, {
        listen: { port: 4000 },
    });

    console.log(`🚀 Server ready at: ${url}`);
}

// Jest sets `JEST_WORKER_ID`; use it to avoid starting the server on import.
if (process.env.JEST_WORKER_ID === undefined) {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    void startServer().catch((err) => {
        console.error(err);
        process.exit(1);
    });
}
