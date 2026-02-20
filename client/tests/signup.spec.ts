import { test } from '@playwright/test';
import { SignUpPage } from './pages';

/**
 * Sign Up Test Suite
 */

test.describe('Sign Up', () => {
  let signUp: SignUpPage;

  test.beforeEach(async ({ page }) => {
    signUp = new SignUpPage(page);
    await signUp.goto();
  });

  test('page displays correctly on load', async () => {
    await signUp.shouldBeVisible();
    await signUp.shouldHaveDisabledButton();
  });

  test('button enables only after valid inputs', async () => {
    await signUp.fillForm();

    await signUp.shouldEnableButton();
  });

  test('password visibility toggle works', async () => {
    await signUp.shouldHavePasswordType('password');
    await signUp.togglePasswordVisibility();
    await signUp.shouldHavePasswordType('text');
  });

  test('confirm password shows mismatch error', async () => {
    await signUp.fillMismatchedConfirmPassword();
    await signUp.shouldShowConfirmPasswordError();
  });
});
