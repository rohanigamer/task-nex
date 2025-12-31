// Application Constants

const SUBSCRIPTION_PLANS = {
    FREE: 'free',
    PRO: 'pro',
    ENTERPRISE: 'enterprise'
};

const SUBSCRIPTION_STATUS = {
    ACTIVE: 'active',
    CANCELED: 'canceled',
    PAST_DUE: 'past_due',
    TRIALING: 'trialing',
    INCOMPLETE: 'incomplete'
};

const USER_ROLES = {
    USER: 'user',
    MANAGER: 'manager',
    ADMIN: 'admin'
};

const PROJECT_STATUS = {
    PLANNING: 'planning',
    ACTIVE: 'active',
    ON_HOLD: 'on-hold',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
};

const TASK_STATUS = {
    TODO: 'todo',
    IN_PROGRESS: 'in-progress',
    REVIEW: 'review',
    DONE: 'done'
};

const PRIORITY_LEVELS = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    URGENT: 'urgent'
};

const CUSTOMER_STATUS = {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    LEAD: 'lead'
};

const PAYMENT_STATUS = {
    PENDING: 'pending',
    SUCCEEDED: 'succeeded',
    FAILED: 'failed',
    REFUNDED: 'refunded'
};

const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
};

const ERROR_MESSAGES = {
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    NOT_FOUND: 'Resource not found',
    VALIDATION_ERROR: 'Validation error',
    SERVER_ERROR: 'Internal server error',
    INVALID_CREDENTIALS: 'Invalid credentials',
    USER_EXISTS: 'User already exists',
    INVALID_TOKEN: 'Invalid or expired token'
};

const FILE_UPLOAD = {
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
};

const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100
};

module.exports = {
    SUBSCRIPTION_PLANS,
    SUBSCRIPTION_STATUS,
    USER_ROLES,
    PROJECT_STATUS,
    TASK_STATUS,
    PRIORITY_LEVELS,
    CUSTOMER_STATUS,
    PAYMENT_STATUS,
    HTTP_STATUS,
    ERROR_MESSAGES,
    FILE_UPLOAD,
    PAGINATION
};

