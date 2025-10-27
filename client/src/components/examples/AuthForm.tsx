import AuthForm from '../AuthForm';

export default function AuthFormExample() {
  return <AuthForm onComplete={() => console.log('Auth completed')} />;
}
