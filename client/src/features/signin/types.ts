export interface SignInFormValues {
  email: string;
  password: string;
}

export interface SignInFormProps {
  values: SignInFormValues;
  onChange: (field: keyof SignInFormValues, value: string) => void;
  serverError?: string;
  onSubmit: () => void;
  isValid: boolean;
  isSubmitting?: boolean;
}
