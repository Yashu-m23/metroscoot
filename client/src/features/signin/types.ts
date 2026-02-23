export interface SignInFormValues {
  email: string;
  password: string;
}

export interface SignInFormProps {
  values: SignInFormValues;
  onChange: (field: keyof SignInFormValues, value: string) => void;
  emailError?: string;
  serverError?: string;
  onEmailTouched: () => void;
  onSubmit: () => void;
  isValid: boolean;
  isSubmitting?: boolean;
}
