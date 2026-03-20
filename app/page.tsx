'use client';

import { useRouter } from 'next/navigation';
import { useDiligence } from '@/hooks/useDiligence';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useEffect } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const { userRole, setUserRole } = useDiligence();

  // Redirect if already logged in
  useEffect(() => {
    if (userRole) {
      router.push(`/dashboard/${userRole}`);
    }
  }, [userRole, router]);

  const handleLogin = (role: 'admin' | 'client') => {
    setUserRole(role);
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mb-4">
              <span className="text-white text-xl font-bold">📊</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Project Atlas</h1>
            <p className="text-slate-600 text-sm mt-1">Live Diligence Workspace</p>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-600 font-medium">Company: TargetCo, Inc.</p>
              <p className="text-sm text-slate-600">Deal: Sell-Side Diligence</p>
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-3">
            <Button
              onClick={() => handleLogin('admin')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-base font-semibold"
            >
              Broker Admin
            </Button>
            <Button
              onClick={() => handleLogin('client')}
              variant="outline"
              className="w-full py-6 text-base font-semibold"
            >
              Client / Seller
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-500">
              This is a clickable prototype for stakeholder demo.
            </p>
            <p className="text-xs text-slate-600 font-medium mt-2">
              ✓ 35 requests seeded across 7 categories
            </p>
          </div>
        </Card>

        {/* Product tagline */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-600">
            Combining request tracking + document management
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Replaces spreadsheets and email coordination
          </p>
        </div>
      </div>
    </div>
  );
}
