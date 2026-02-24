import type { LucideIcon } from 'lucide-react';

interface AuthInputProps {
  label: string;
  placeholder: string;
  value: string;
  type?: string;
  icon: LucideIcon;
  onChange: (value: string) => void;
}

export const AuthInput = ({
  label,
  placeholder,
  value,
  type = 'text',
  icon: Icon,
  onChange,
}: AuthInputProps) => {
  return (
    <label className="block text-left text-sm font-medium text-slate-700">
      <span>{label}</span>
      <div className="mt-2 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2">
        <Icon size={16} className="text-slate-400" />
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={event => onChange(event.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </label>
  );
};

export default AuthInput;
