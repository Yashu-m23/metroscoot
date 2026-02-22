import { test } from '@playwright/test';
import { SignInPage } from './pages';

/**
 * Sign In Test Suite
 */

test.describe('Sign In', () => {
  let signIn: SignInPage;

  test.beforeEach(async ({ page }) => {
    signIn = new SignInPage(page);
    await signIn.goto();
  });

  test('page displays correctly on load', async () => {
    await signIn.shouldBeVisible();
    await signIn.shouldHaveDisabledButton();
  });

  test('button enables only after valid inputs', async () => {
    await signIn.fillForm();

    await signIn.shouldEnableButton();
  });

  test('password visibility toggle works', async () => {
    await signIn.shouldHavePasswordType('password');
    await signIn.togglePasswordVisibility();
    await signIn.shouldHavePasswordType('text');
  });

  test('invalid email shows error', async () => {
    await signIn.fillInvalidEmail();

    await signIn.shouldShowEmailError();
  });
});
