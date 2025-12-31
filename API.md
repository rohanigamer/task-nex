# API Documentation

Base URL: `/api`

All endpoints require authentication unless noted otherwise. Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Authentication

### Register User
- **POST** `/auth/register`
- **Public**: Yes
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "token": "jwt-token",
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
  ```

### Login
- **POST** `/auth/login`
- **Public**: Yes
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Get Current User
- **GET** `/auth/me`
- **Public**: No

### Forgot Password
- **POST** `/auth/forgot-password`
- **Public**: Yes
- **Body**:
  ```json
  {
    "email": "john@example.com"
  }
  ```

### Reset Password
- **POST** `/auth/reset-password`
- **Public**: Yes
- **Body**:
  ```json
  {
    "token": "reset-token",
    "password": "newpassword123"
  }
  ```

## Users

### Get All Users
- **GET** `/users`
- **Access**: Admin only

### Get User by ID
- **GET** `/users/:id`
- **Access**: Owner, Admin, Manager

### Update User
- **PUT** `/users/:id`
- **Access**: Owner, Admin

### Delete User
- **DELETE** `/users/:id`
- **Access**: Admin only

## Customers

### Get All Customers
- **GET** `/customers`

### Create Customer
- **POST** `/customers`
- **Body**:
  ```json
  {
    "name": "Acme Corp",
    "email": "contact@acme.com",
    "phone": "+1234567890",
    "company": "Acme Corporation",
    "status": "active"
  }
  ```

### Update Customer
- **PUT** `/customers/:id`

### Delete Customer
- **DELETE** `/customers/:id`

## Projects

### Get All Projects
- **GET** `/projects`
- **Query Parameters**: `?status=active&customer=customer-id`

### Create Project
- **POST** `/projects`
- **Body**:
  ```json
  {
    "name": "Website Redesign",
    "description": "Complete redesign",
    "customer": "customer-id",
    "status": "active",
    "progress": 0
  }
  ```

### Update Project
- **PUT** `/projects/:id`

### Delete Project
- **DELETE** `/projects/:id`

## Tasks

### Get All Tasks
- **GET** `/tasks`
- **Query Parameters**: `?status=todo&project=project-id&assignedTo=user-id`

### Create Task
- **POST** `/tasks`
- **Body**:
  ```json
  {
    "title": "Design mockups",
    "description": "Create initial designs",
    "project": "project-id",
    "status": "todo",
    "priority": "high",
    "dueDate": "2024-12-31"
  }
  ```

### Update Task
- **PUT** `/tasks/:id`

### Delete Task
- **DELETE** `/tasks/:id`

## Subscriptions

### Get Subscriptions
- **GET** `/subscriptions`

### Create Subscription
- **POST** `/subscriptions`
- **Body**:
  ```json
  {
    "plan": "pro",
    "paymentMethodId": "pm_xxx"
  }
  ```

### Cancel Subscription
- **DELETE** `/subscriptions/:id`

### Webhook Handler
- **POST** `/subscriptions/webhook`
- **Public**: Yes (Stripe signature verification)

## Payments

### Get Invoices
- **GET** `/payments/invoices`

### Get Invoice by ID
- **GET** `/payments/invoices/:id`

### Create Payment Intent
- **POST** `/payments/create-intent`
- **Body**:
  ```json
  {
    "amount": 29.00,
    "currency": "usd"
  }
  ```

## Analytics

### Dashboard Analytics
- **GET** `/analytics/dashboard`

### Revenue Analytics
- **GET** `/analytics/revenue?startDate=2024-01-01&endDate=2024-12-31`

### User Analytics
- **GET** `/analytics/users`
- **Access**: Admin only

## File Upload

### Upload File
- **POST** `/upload`
- **Content-Type**: `multipart/form-data`
- **Body**: Form data with `file` field

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

### Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

API requests are rate-limited to 100 requests per 15 minutes per IP address.

