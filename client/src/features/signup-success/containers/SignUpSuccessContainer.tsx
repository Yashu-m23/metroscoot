import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignUpSuccessCard } from '../components';

/**
 * Container component for Sign Up Success
 */
export const SignUpSuccessContainer = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [navigate]);

  return <SignUpSuccessCard />;
};

export default SignUpSuccessContainer;
