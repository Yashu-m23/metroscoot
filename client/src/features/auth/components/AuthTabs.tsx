import { useNavigate } from 'react-router-dom';

interface AuthTabsProps {
  active: 'login' | 'signup';
}

export const AuthTabs = ({ active }: AuthTabsProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center rounded-full bg-slate-100 p-1">
      <button
        type="button"
        onClick={() => navigate('/signin')}
        className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
          active === 'login' ? 'bg-white text-slate-900 shadow' : 'text-slate-500'
        }`}
      >
        Login
      </button>
      <button
        type="button"
        onClick={() => navigate('/signup')}
        className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
          active === 'signup' ? 'bg-white text-slate-900 shadow' : 'text-slate-500'
        }`}
      >
        Sign Up
      </button>
    </div>
  );
};

export default AuthTabs;
