import { createCsrfMiddleware, createStart } from '@tanstack/react-start';

interface HandledRequest {
    handlerType: string;
}

// Declared explicitly: the framework default disappears as soon as a start file exists.
const csrfMiddleware: ReturnType<typeof createCsrfMiddleware> = createCsrfMiddleware({
    filter: (request: HandledRequest): boolean => request.handlerType === 'serverFn',
});

export const startInstance = createStart(() => ({
    requestMiddleware: [csrfMiddleware],
}));
