const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Airline Management System API',
            version: '1.0.0',
            description: 'Comprehensive backend REST API documentation for the Airline Management System',
        },
        servers: [
            {
                url: 'http://localhost:3000/api/v1',
                description: 'Local development server'
            }
        ],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: 'apiKey',
                    in: 'header',
                    name: 'x-access-token',
                    description: 'Header token for admin and authenticated actions (x-access-token)'
                }
            }
        },
        paths: {
            '/auth/signup': {
                post: {
                    summary: 'Register a new user account',
                    tags: ['Authentication'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['email', 'password'],
                                    properties: {
                                        email: { type: 'string', example: 'new_user@airline.com' },
                                        password: { type: 'string', example: 'password123' },
                                        role: { type: 'string', enum: ['admin', 'passenger'], example: 'passenger' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'User successfully created' },
                        400: { description: 'Validation error' }
                    }
                }
            },
            '/auth/signin': {
                post: {
                    summary: 'Login to receive JWT tokens',
                    tags: ['Authentication'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['email', 'password'],
                                    properties: {
                                        email: { type: 'string', example: 'admin@airline.com' },
                                        password: { type: 'string', example: 'password123' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Authenticated successfully' },
                        401: { description: 'Invalid credentials' }
                    }
                }
            },
            '/auth/refresh': {
                post: {
                    summary: 'Rotate expired access token using refresh token',
                    tags: ['Authentication'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['refreshToken'],
                                    properties: {
                                        refreshToken: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Access token rotated' },
                        401: { description: 'Invalid or expired token' }
                    }
                }
            },
            '/auth/logout': {
                post: {
                    summary: 'Log out a user and remove active refresh token',
                    tags: ['Authentication'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['refreshToken'],
                                    properties: {
                                        refreshToken: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Logged out successfully' }
                    }
                }
            },
            '/airplanes': {
                get: {
                    summary: 'List all airplanes',
                    tags: ['Airplanes'],
                    responses: {
                        200: { description: 'Airplanes listed successfully' }
                    }
                },
                post: {
                    summary: 'Create a new airplane (Admin only)',
                    tags: ['Airplanes'],
                    security: [{ BearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['modelNumber', 'capacity'],
                                    properties: {
                                        modelNumber: { type: 'string', example: 'Boeing777' },
                                        capacity: { type: 'integer', example: 300 }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Airplane created' },
                        403: { description: 'Forbidden' }
                    }
                }
            },
            '/airplanes/{id}': {
                get: {
                    summary: 'Get airplane by ID',
                    tags: ['Airplanes'],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Airplane details retrieved' },
                        404: { description: 'Not Found' }
                    }
                },
                patch: {
                    summary: 'Update airplane details (Admin only)',
                    tags: ['Airplanes'],
                    security: [{ BearerAuth: [] }],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        capacity: { type: 'integer', example: 350 }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Airplane updated' }
                    }
                },
                delete: {
                    summary: 'Delete airplane (Admin only)',
                    tags: ['Airplanes'],
                    security: [{ BearerAuth: [] }],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Airplane deleted' }
                    }
                }
            },
            '/airports': {
                get: {
                    summary: 'List all airports',
                    tags: ['Airports'],
                    responses: {
                        200: { description: 'Airports listed successfully' }
                    }
                },
                post: {
                    summary: 'Create a new airport (Admin only)',
                    tags: ['Airports'],
                    security: [{ BearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['name', 'code', 'city'],
                                    properties: {
                                        name: { type: 'string', example: 'Chicago O Hare International' },
                                        code: { type: 'string', example: 'ORD' },
                                        city: { type: 'string', example: 'Chicago' },
                                        address: { type: 'string', example: '10000 W O Hare Ave' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Airport created' }
                    }
                }
            },
            '/airports/{id}': {
                get: {
                    summary: 'Get airport by ID',
                    tags: ['Airports'],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Airport details retrieved' }
                    }
                },
                patch: {
                    summary: 'Update airport details (Admin only)',
                    tags: ['Airports'],
                    security: [{ BearerAuth: [] }],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        name: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Airport updated' }
                    }
                },
                delete: {
                    summary: 'Delete airport (Admin only)',
                    tags: ['Airports'],
                    security: [{ BearerAuth: [] }],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Airport deleted' }
                    }
                }
            },
            '/flights': {
                get: {
                    summary: 'Search flights with filters, pagination, and sorting',
                    tags: ['Flights'],
                    parameters: [
                        { name: 'trips', in: 'query', description: 'Filter by route, e.g. JFK-LAX', schema: { type: 'string' } },
                        { name: 'departureDate', in: 'query', description: 'Filter by date (YYYY-MM-DD)', schema: { type: 'string' } },
                        { name: 'minPrice', in: 'query', schema: { type: 'number' } },
                        { name: 'maxPrice', in: 'query', schema: { type: 'number' } },
                        { name: 'sort', in: 'query', description: 'e.g. price_ASC,departureTime_DESC', schema: { type: 'string' } },
                        { name: 'page', in: 'query', schema: { type: 'integer' } },
                        { name: 'limit', in: 'query', schema: { type: 'integer' } }
                    ],
                    responses: {
                        200: { description: 'List of flights retrieved' }
                    }
                },
                post: {
                    summary: 'Create a new flight (Admin only)',
                    tags: ['Flights'],
                    security: [{ BearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['flightNumber', 'airplaneId', 'departureAirportId', 'arrivalAirportId', 'departureTime', 'arrivalTime', 'price'],
                                    properties: {
                                        flightNumber: { type: 'string', example: 'UA101' },
                                        airplaneId: { type: 'integer', example: 1 },
                                        departureAirportId: { type: 'string', example: 'JFK' },
                                        arrivalAirportId: { type: 'string', example: 'LAX' },
                                        departureTime: { type: 'string', example: '2026-07-20T10:00:00Z' },
                                        arrivalTime: { type: 'string', example: '2026-07-20T16:00:00Z' },
                                        price: { type: 'number', example: 450.00 },
                                        boardingGate: { type: 'string', example: 'Gate A2' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Flight created' }
                    }
                }
            },
            '/seats': {
                post: {
                    summary: 'Configure a seat for an airplane (Admin only)',
                    tags: ['Seats'],
                    security: [{ BearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['airplaneId', 'row', 'col', 'seatNumber', 'type'],
                                    properties: {
                                        airplaneId: { type: 'integer', example: 1 },
                                        row: { type: 'integer', example: 1 },
                                        col: { type: 'string', example: 'A' },
                                        seatNumber: { type: 'string', example: '1A' },
                                        type: { type: 'string', enum: ['economy', 'premium-economy', 'business', 'first'], example: 'first' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Seat configured successfully' }
                    }
                }
            },
            '/seats/flight/{flightId}': {
                get: {
                    summary: 'Get real-time seat availability map for a specific flight',
                    tags: ['Seats'],
                    parameters: [{ name: 'flightId', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Seat map retrieved' }
                    }
                }
            },
            '/bookings': {
                post: {
                    summary: 'Book a flight with multiple passengers (Authenticated)',
                    tags: ['Bookings'],
                    security: [{ BearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['flightId', 'passengers'],
                                    properties: {
                                        flightId: { type: 'integer', example: 1 },
                                        passengers: {
                                            type: 'array',
                                            items: {
                                                type: 'object',
                                                required: ['seatId', 'firstName', 'lastName', 'gender', 'age'],
                                                properties: {
                                                    seatId: { type: 'integer', example: 1 },
                                                    firstName: { type: 'string', example: 'John' },
                                                    lastName: { type: 'string', example: 'Doe' },
                                                    gender: { type: 'string', enum: ['M', 'F', 'O'], example: 'M' },
                                                    age: { type: 'integer', example: 35 }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Booking created with pending payment status' }
                    }
                }
            },
            '/bookings/history': {
                get: {
                    summary: 'Get user\'s booking history (Authenticated)',
                    tags: ['Bookings'],
                    security: [{ BearerAuth: [] }],
                    responses: {
                        200: { description: 'List of bookings retrieved' }
                    }
                }
            },
            '/bookings/{id}/cancel': {
                post: {
                    summary: 'Cancel a booking and compute refund rules (Authenticated)',
                    tags: ['Bookings'],
                    security: [{ BearerAuth: [] }],
                    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                    responses: {
                        200: { description: 'Booking successfully cancelled' }
                    }
                }
            },
            '/payments': {
                post: {
                    summary: 'Simulate mock payment for a booking (Authenticated)',
                    tags: ['Payments'],
                    security: [{ BearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['bookingId'],
                                    properties: {
                                        bookingId: { type: 'integer', example: 1 }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Payment successfully processed' }
                    }
                }
            },
            '/admin/dashboard': {
                get: {
                    summary: 'Get admin dashboard statistics (Admin only)',
                    tags: ['Admin Reporting'],
                    security: [{ BearerAuth: [] }],
                    responses: {
                        200: { description: 'Dashboard stats overview retrieved' }
                    }
                }
            },
            '/admin/reports/routes': {
                get: {
                    summary: 'Get report of most popular routes by booking frequency (Admin only)',
                    tags: ['Admin Reporting'],
                    security: [{ BearerAuth: [] }],
                    responses: {
                        200: { description: 'Popular routes report retrieved' }
                    }
                }
            },
            '/admin/reports/stats': {
                get: {
                    summary: 'Get report of flight count aggregates by status (Admin only)',
                    tags: ['Admin Reporting'],
                    security: [{ BearerAuth: [] }],
                    responses: {
                        200: { description: 'Flight status stats retrieved' }
                    }
                }
            },
            '/admin/reports/revenue': {
                get: {
                    summary: 'Get detailed revenue reports by flight route (Admin only)',
                    tags: ['Admin Reporting'],
                    security: [{ BearerAuth: [] }],
                    responses: {
                        200: { description: 'Revenue report retrieved' }
                    }
                }
            }
        }
    },
    apis: []
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
