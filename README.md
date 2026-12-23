# Personal Portfolio Management API

**Baizhigit Nurkeldi** · SE-2508  
Web Technologies 2 · Assignment 2 · Web Application Architecture with Express

I built a Node.js and Express API to manage personal portfolio profiles. A client can list, retrieve, create, update and delete profiles. I used Postman to inspect the HTTP status and JSON body for each request.

[Setup](#setup) · [Architecture](#architecture) · [API reference](#api-reference) · [Postman results](#postman-results) · [Reflection](#reflection)

## Setup

I initialized the project with `npm init -y` and installed Express with `npm install express`. The tested project used Express 5.3.0.

To run the project from the repository root with Node.js and npm installed, use the following commands.

```bash
npm ci
node app.js
```

Keep the terminal open and send `GET http://localhost:3000/api/profiles` from Postman. The model stores profiles in a JavaScript array. Restarting the server restores the two initial profiles and discards any changes.

## Architecture

I separated the data operations from the HTTP handlers using the MVC pattern. The controller returns JSON directly, so the API needs no HTML templates. Postman acts as the client.

| File | Responsibility |
| --- | --- |
| `app.js` | Starts Express on port 3000, parses JSON, mounts the router and registers the error handlers. |
| `routes/profileRoutes.js` | Uses `express.Router()` to map each HTTP method and path to a controller function. |
| `middleware/validateProfile.js` | Checks the four required fields before POST and PUT. Calls `next()` only when validation succeeds. |
| `controllers/profileController.js` | Reads the request, converts the ID to a number, calls the model and sends an HTTP status and JSON response. |
| `models/profileModel.js` | Stores profiles, assigns IDs and performs lookups, inserts, updates and deletions. |

For example, when I sent `PUT /api/profiles/1`, the router matched `/:id`. After validation, the controller converted the string `"1"` to the number `1` so the model could find the record using strict equality. The response contained the updated profile with its original ID.

## API reference

Base URL for all requests is `http://localhost:3000`. Replace `:id` with a numeric profile ID.

| Method | Path | Success | Response |
| --- | --- | --- | --- |
| GET | `/api/profiles` | 200 OK | Array of profiles |
| GET | `/api/profiles/:id` | 200 OK | One profile |
| POST | `/api/profiles` | 201 Created | New profile with a generated ID |
| PUT | `/api/profiles/:id` | 200 OK | Updated profile with the same ID |
| DELETE | `/api/profiles/:id` | 200 OK | Deletion confirmation |

### Request body

For POST and PUT, select **Body → raw → JSON** in Postman. Send all four fields as non-empty strings with `Content-Type: application/json`. The server assigns the numeric `id` when creating a profile.

```json
{
  "name": "Arman",
  "email": "arman@example.com",
  "title": "Java Developer",
  "bio": "I love Java"
}
```

### Error handling

| Status | Cause | JSON error message |
| --- | --- | --- |
| 400 | Missing or empty required field | For example, `Name is required` |
| 400 | Malformed JSON | `Invalid JSON` |
| 404 | No profile matches the requested ID | `Profile not found` |
| 404 | No route matches the request | `Route not found` |
| 500 | Unexpected server exception | `Internal Server Error` |

The JSON parser runs before the router. The unknown-route handler follows the router, and the centralized error handler takes four parameters, `(err, req, res, next)`. I checked malformed JSON separately with curl. I did not test the 500 response.

## Postman results

The nine screenshots below cover five successful requests and four requests that the API rejected as expected.

### 1. List all profiles

`GET /api/profiles` · **200 OK**

The initial list contained Serik (ID 1) and Alik (ID 2).

![Postman lists Serik and Alik](screenshots/get-all.png)

### 2. Retrieve one profile

`GET /api/profiles/1` · **200 OK**

The response contained one object. Serik’s original title was Backend Developer.

![Postman returns the profile with ID 1](screenshots/get-by-id.png)

### 3. Create a profile

`POST /api/profiles` · **201 Created**

I sent Arman’s four profile fields. The server returned the new record with ID `1798029317986`.

![Postman shows Arman's request body and generated ID](screenshots/create-profile.png)

### 4. Update a profile

`PUT /api/profiles/1` · **200 OK**

I changed Serik’s title to Senior Backend Developer and updated the biography. The returned ID stayed at 1.

![Postman shows the updated title and biography for profile 1](screenshots/update-profile.png)

### 5. Delete a profile

`DELETE /api/profiles/2` · **200 OK**

I sent the ID in the URL without a request body. The server replied with `Profile deleted successfully`.

![Postman confirms deletion of profile 2](screenshots/delete-profile.png)

### 6. Omit the required name

`POST /api/profiles` · **400 Bad Request**

I sent valid JSON containing email, title and bio. The validator rejected the request with `Name is required`.

![Postman shows the request without a name and the validation error](screenshots/validation-error.png)

### 7. Request a missing profile

`GET /api/profiles/999` · **404 Not Found**

The request matched the profile route. The model found no record with ID 999, so the controller returned `Profile not found`.

![Postman shows Profile not found for ID 999](screenshots/profile-not-found.png)

### 8. Request an unknown route

`GET /api/test` · **404 Not Found**

No route matched this path. The fallback handler returned `Route not found`.

![Postman shows Route not found for the test path](screenshots/route-not-found.png)

### 9. Send a request without a body

`POST /api/profiles` · **400 Bad Request**

I selected **Body → none**. The validator checked the name first and returned `Name is required`, just as it did when only the name was missing.

![Postman shows no request body and a 400 response](screenshots/invalid-json.png)

## Reflection

Comparing the two 404 responses helped me understand where a request stops. The request for profile 999 reached the controller, while the request for `/api/test` stopped at the fallback handler. I also learned why middleware order matters. Express must parse the JSON before the validator can check individual fields. Keeping the array in the model made it easy to reset my test data by restarting the server.
