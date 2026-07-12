'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Briefcase, Check, Users } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';

type Role = 'recruiter' | 'candidate' | null;

export default function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (!selectedRole) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Navigate to appropriate dashboard based on role
      // if (selectedRole === 'recruiter') {
      //   navigate('/app/recruiter/dashboard');
      // } else {
      //   navigate('/app/candidate/dashboard');
      // }
      console.log(`Selected role: ${selectedRole}`);
    }, 800);
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-linear-to-br from-background via-background to-primary/5 p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tight">
            Choose your role
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Select how you'll be using HireAI to get the best experience
            tailored to your needs.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Recruiter Card */}
          <Card
            className={cn(
              'cursor-pointer transition-all duration-300 hover:shadow-lg',
              selectedRole === 'recruiter'
                ? 'border-primary shadow-md ring-2 ring-primary/20'
                : 'hover:border-primary/50',
            )}
            onClick={() => handleRoleSelect('recruiter')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Briefcase className="size-6" />
                </div>
                {selectedRole === 'recruiter' && (
                  <div className="p-1 rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" />
                  </div>
                )}
              </div>
              <CardTitle className="text-2xl mt-4">I'm a Recruiter</CardTitle>
              <CardDescription className="text-base">
                Hire top talent faster with AI-powered tools
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {[
                  'AI resume screening & ranking',
                  'Automated interview scheduling',
                  'Candidate pipeline management',
                  'Team collaboration tools',
                  'Analytics & hiring insights',
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <div className="p-0.5 rounded-full bg-primary/20">
                      <Check className="size-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Candidate Card */}
          <Card
            className={cn(
              'cursor-pointer transition-all duration-300 hover:shadow-lg',
              selectedRole === 'candidate'
                ? 'border-primary shadow-md ring-2 ring-primary/20'
                : 'hover:border-primary/50',
            )}
            onClick={() => handleRoleSelect('candidate')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Users className="size-6" />
                </div>
                {selectedRole === 'candidate' && (
                  <div className="p-1 rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" />
                  </div>
                )}
              </div>
              <CardTitle className="text-2xl mt-4">I'm a Candidate</CardTitle>
              <CardDescription className="text-base">
                Find your dream job with AI-powered matching
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {[
                  'AI-powered job matching',
                  'Resume optimization tools',
                  'Interview preparation guides',
                  'Application tracking',
                  'Personalized job recommendations',
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <div className="p-0.5 rounded-full bg-primary/20">
                      <Check className="size-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Continue Button */}
        <div className="flex flex-col items-center gap-4">
          <Button
            size="lg"
            className="min-w-50"
            disabled={!selectedRole || loading}
            onClick={handleContinue}
          >
            {loading ? (
              'Setting up your experience...'
            ) : (
              <>
                Continue as{' '}
                {selectedRole === 'recruiter'
                  ? 'Recruiter'
                  : selectedRole === 'candidate'
                    ? 'Candidate'
                    : '...'}
                <ArrowRight className="ml-2 size-4" />
              </>
            )}
          </Button>
          <p className="text-sm text-muted-foreground">
            You can change this later in your account settings
          </p>
        </div>
      </div>
    </div>
  );
}
