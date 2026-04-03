//jestserver.js
const request = require("supertest");

process.env.NODE_ENV = "test";

jest.mock("./db", ()=> ({
    connectDB: jest.fn(() => Promise.resolve())
}));

const app = require("./server");
const { connectDB } = require("./db");

describe("Jest test for server.js", () => {
    test("Routes load correctly", () => {
        expect(app).toBeDefined();
    });
    test("GET request should pass without JSON middleware error", async () => {
        const res = await request(app).get("/random");
        expect(res.statusCode).toBe(404);
    });
    test("POST request should parse JSON correctly", async () => {
        app.post("/json-test", (req, res) => {
            res.json({name:req.body.name});
        });
        const res = await request(app)
        .post("/json-test")
        .send({name:"Sai"});
        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe("Sai");
    });
    test("connectDB should not be called in test mdoe", () => {
        expect(connectDB).not.toHaveBeenCalled();
    });

});