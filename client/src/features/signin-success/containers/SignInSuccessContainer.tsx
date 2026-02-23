import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignInSuccessCard } from '../components';

/**
 * Container component for Sign In Success
 */
export const SignInSuccessContainer = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [navigate]);

  return <SignInSuccessCard />;
};

export default SignInSuccessContainer;
