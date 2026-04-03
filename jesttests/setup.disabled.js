/*jest.mock("../db", () => {

  const mockUsers = [];
  const mockProducts = [];
  const mockCart = [];
  const mockOrders = [];

  // helps to generate fake IDs
  const createId = () =>
    Math.random().toString(16).substring(2, 26).padEnd(24, "0");

  return {
    connectDB: jest.fn(() => Promise.resolve()), 

    getDb: () => ({
      collection: (name) => {

        // USERS 
        if (name === "users") {
          return {

            findOne: async (query) =>
              mockUsers.find(
                u =>
                  u.username === query.username ||
                  u.email === query.email
              ),

            insertOne: async (doc) => {
              const _id = createId();
              const newUser = { ...doc, _id };
              mockUsers.push(newUser);
              return { insertedId: _id };
            },

            updateOne: async (filter, update) => {
              const user = mockUsers.find(
                u => u.username === filter.username
              );
              if (user && update.$set) {
                Object.assign(user, update.$set);
                return { modifiedCount: 1 };
              }
              return { modifiedCount: 0 };
            },

            deleteOne: async (filter) => {
              const index = mockUsers.findIndex(
                u => u.username === filter.username
              );
              if (index !== -1) {
                mockUsers.splice(index, 1);
                return { deletedCount: 1 };
              }
              return { deletedCount: 0 };
            }
          };
        }

        // PRODUCT 
        if (name === "products") {
          return {

            insertOne: async (doc) => {
              const _id = createId();
              const newProduct = { ...doc, _id };
              mockProducts.push(newProduct);
              return { insertedId: _id };
            },

            insertMany: async (docs) => {
              docs.forEach(doc => {
                const _id = createId();
                mockProducts.push({ ...doc, _id });
              });
              return { insertedCount: docs.length };
            },

            find: () => ({
              toArray: async () => mockProducts
            }),

            findOne: async (query) =>
              mockProducts.find( p => p._id === (query._id?.toString ? query._id.toString() : query._id)
              ),

            updateOne: async (filter, update) => {
              const product = mockProducts.find(
                p => p._id === (filter._id?.toString ? filter._id.toString() : filter._id)
              );

              if (product && update.$inc?.count) {
                product.count += update.$inc.count;
                return { modifiedCount: 1 };
              }

              return { modifiedCount: 0 };
            }
          };
        }

        // CART 
        if (name === "cart") {
          return {

            insertOne: async (doc) => {
              const _id = createId();
              const newItem = { ...doc, _id };
              mockCart.push(newItem);
              return { insertedId: _id };
            },

            findOne: async (query) =>
              mockCart.find(
                c =>
                  (c._id === (query._id?.toString ? query._id.toString() : query._id) || 
                    (c.productId === query.productId &&
                    c.userId === query.userId))
              ),

            updateOne: async (filter, update) => {
              const item = mockCart.find(
                c =>
                  c.productId === filter.productId &&
                  c.userId === filter.userId
              );

              if (item && update.$inc?.quantity) {
                item.quantity += update.$inc.quantity;
                return { modifiedCount: 1 };
              }

              return { modifiedCount: 0 };
            },

            find: (query) => ({
              toArray: async () =>
                mockCart.filter(
                  c => c.userId === query.userId
                )
            }),

            deleteOne: async (filter) => {
              const index = mockCart.findIndex(
                c =>
                  c._id === (filter._id?.toString ? filter._id.toString() : filter._id) &&
                  c.userId === filter.userId
              );

              if (index !== -1) {
                mockCart.splice(index, 1);
                return { deletedCount: 1 };
              }

              return { deletedCount: 0 };
            },

            deleteMany: async (filter) => {
              let count = 0;
              for (let i = mockCart.length - 1; i >= 0; i--) {
                if (mockCart[i].userId === filter.userId) {
                  mockCart.splice(i, 1);
                  count++;
                }
              }
              return { deletedCount: count };
            }
          };
        }

        // ORDERS 
        if (name === "orders") {
          return {
            insertOne: async (doc) => {
              mockOrders.push(doc);
              return { insertedId: createId() };
            }
          };
        }

        return {};
      }
    })
  };
});

// Reset storage before every test 
beforeEach(() => {
  jest.resetModules();
});*/





