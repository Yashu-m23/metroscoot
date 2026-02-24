export interface SignUpFormValues {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface SignUpFormProps {
  values: SignUpFormValues;
  onChange: (field: keyof SignUpFormValues, value: string) => void;
  onSubmit: () => void;
  isValid: boolean;
  serverError?: string;
  isSubmitting?: boolean;
}
