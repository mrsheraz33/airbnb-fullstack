import assert from "node:assert/strict"
import test from "node:test"
import jwt from "jsonwebtoken"
import isAuth from "../middleware/isAuthMiddleware.js"

const createResponse = () => ({
    statusCode: undefined,
    body: undefined,
    status(statusCode) {
        this.statusCode = statusCode
        return this
    },
    json(body) {
        this.body = body
        return this
    }
})

test("returns 401 when the request has no token", async () => {
    const response = createResponse()

    await isAuth({ cookies: {} }, response, () => {
        assert.fail("next should not be called")
    })

    assert.equal(response.statusCode, 401)
})

test("accepts a valid token and sets the authenticated user id", async () => {
    process.env.JWT_SECRET = "test-secret"
    const userId = "user-123"
    const token = jwt.sign({ userId }, process.env.JWT_SECRET)
    const request = { cookies: { token } }
    let nextCalled = false

    await isAuth(request, createResponse(), () => {
        nextCalled = true
    })

    assert.equal(nextCalled, true)
    assert.equal(request.userId, userId)
})

test("returns 401 when the token is invalid", async () => {
    process.env.JWT_SECRET = "test-secret"
    const response = createResponse()

    await isAuth({ cookies: { token: "invalid-token" } }, response, () => {
        assert.fail("next should not be called")
    })

    assert.equal(response.statusCode, 401)
})
