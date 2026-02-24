import { request, APIRequestContext, APIResponse } from '@playwright/test';


//// This test script is a global setup file that checks for network connectivity before running the test suite.
async function globalSetup(): Promise<void> {
  console.log('Checking network connectivity...');

  const requestContext: APIRequestContext = await request.newContext();

  try {
    const response: APIResponse = await requestContext.get('https://www.google.com', {
      timeout: 5000
    });

    if (!response.ok()) {
      throw new Error('No internet connection!');
    }

    console.log('Network check passed, proceeding with test suite execution...');
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Network check failed:', error.message);
    } else {
      console.error('Network check failed due to an unknown connectivity issue.');
    }
    throw new Error('Stopping test execution due to network issue.');
  }
}

export default globalSetup;