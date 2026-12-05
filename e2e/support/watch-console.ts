import type { BrowserContext, ConsoleMessage, WebError } from '@playwright/test';

/** Collects the errors of every page of a context, such as React warnings. */
export function watchConsole(context: BrowserContext, problems: string[]): void {
    context.on('console', (message: ConsoleMessage): void => {
        if (message.type() === 'error') {
            problems.push(message.text());
        }
    });
    context.on('weberror', (error: WebError): void => {
        problems.push(error.error().message);
    });
}
