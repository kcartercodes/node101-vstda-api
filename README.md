# VSTDA API

## Overview

VSTDA API is a simple RESTful API built with Express.js that manages a list of todo items. This project follows a predefined API contract and includes automated testing using Mocha and Chai.

The API allows users to retrieve, create, and delete todo items, as well as check the server status.

## Base URL

http://localhost:8484

## Technologies Used

* Node.js
* Express.js
* Morgan (logging)
* Mocha (testing)
* Chai (assertions)
* Chai HTTP (API testing)

## Installation

Clone the repository:
git clone https://github.com/YOUR-USERNAME/node101-vstda-api.git

Navigate into the project:
cd node101-vstda-api

Install dependencies:
npm install

## Running the Server

Start the server:
npm start

You should see:
Server is running on http://localhost:8484

## Running Tests

Run all tests:
npm test

All tests must pass to meet project requirements.

## API Endpoints

### GET /

Returns server status

Response:
{
"status": "ok"
}

---

### GET /api/TodoItems

Returns all todo items

---

### GET /api/TodoItems/:id

Returns a single todo item by ID

---

### POST /api/TodoItems

Creates a new todo item

Request Body:
{
"todoItemId": number,
"name": string,
"priority": number,
"completed": boolean
}

Response:
Returns the created todo item

---

### DELETE /api/TodoItems/:id

Deletes a todo item by ID

Response:
Returns the deleted item

## Example Todo Object

{
"todoItemId": 0,
"name": "an item",
"priority": 3,
"completed": false
}

## Notes

* Data is stored in memory and resets when the server restarts
* API follows a predefined contract for testing compatibility
* Server runs on port 8484

## Author

Kenneth Carter
