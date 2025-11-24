import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { authAPI } from '@/services/api';
import { toast } from 'sonner';
import { Mail } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setErrors('Email is required');
      return false;
    }
    if (!emailRegex.test(email)) {
      setErrors('Please enter a valid email address');
      return false;
    }
    setErrors('');
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateEmail()) return;
    setLoading(true);
    try {
      await authAPI.requestPasswordReset(email);
      setSubmitted(true);
      toast.success('If that email exists, a reset link is on its way.');
    } catch (error) {
      console.error(error);
      toast.error('Unable to process your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center">
            <Mail className="h-8 w-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold">Forgot Password</CardTitle>
            <CardDescription className="text-base mt-2">
              Enter your email to receive a password reset link.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors) setErrors('');
                }}
                className={errors ? 'border-destructive' : ''}
              />
              {errors && <p className="text-sm text-destructive">{errors}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Sending reset link...' : 'Send reset link'}
            </Button>
          </form>

          {submitted && (
            <p className="text-sm text-muted-foreground mt-4 text-center">
              If an account with that email exists, you'll receive a secure link shortly.
            </p>
          )}

          <div className="text-center text-sm mt-6">
            <span className="text-muted-foreground">Remembered your password? </span>
            <Link to="/login" className="text-primary font-medium hover:underline">
              Back to login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


