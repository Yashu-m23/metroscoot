export interface SignUpFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SignUpFormProps {
  values: SignUpFormValues;
  onChange: (field: keyof SignUpFormValues, value: string) => void;
  onSubmit: () => void;
  isValid: boolean;
  confirmPasswordError?: string;
  onConfirmPasswordTouched: () => void;
  serverError?: string;
  isSubmitting?: boolean;
}
