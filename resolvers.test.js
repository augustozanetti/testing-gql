const { ApolloServer } = require('@apollo/server');

const { typeDefs, resolvers } = require('./index');

describe('GraphQL resolvers', () => {
    const server = new ApolloServer({ typeDefs, resolvers });

    it('getUser returns a user by id', async () => {
        const response = await server.executeOperation({
            query: `
        query GetUser($id: ID!) {
          getUser(id: $id) {
            id
            name
            email
            age
          }
        }
      `,
            variables: { id: '1' },
        });

        expect(response.body.singleResult.data.getUser).toEqual({
            id: '1',
            name: 'First user',
            email: 'first_user@mail.com',
            age: 30,
        });
    });

    it('getUser returns null when user does not exist', async () => {
        const response = await server.executeOperation({
            query: `
        query GetUser($id: ID!) {
          getUser(id: $id) {
            id
          }
        }
      `,
            variables: { id: '999' },
        });

        expect(response.body.singleResult.data.getUser).toBeNull();
    });

    it('listUsers respects limit', async () => {
        const response = await server.executeOperation({
            query: `
        query ListUsers($limit: Int) {
          listUsers(limit: $limit) {
            id
          }
        }
      `,
            variables: { limit: 2 },
        });

        expect(response.body.singleResult.data.listUsers).toEqual([{ id: '1' }, { id: '2' }]);
    });

    it('querying a non-existent field returns a GraphQL error', async () => {
        const response = await server.executeOperation({
            query: `
        query BadQuery {
          getUser(id: "1") {
            notAField
          }
        }
      `,
        });

        const errors = response.body.singleResult.errors;
        expect(errors?.[0]?.message).toMatch(/Cannot query field/i);
    });
});
