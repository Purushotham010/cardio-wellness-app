import { Activity, LogOut } from 'lucide-react';
import { useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';

export function Header() {
  const auth = useAuth();
  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Activity className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            CardioAI Wellness
          </h1>
        </div>
        <Button variant="ghost" size="icon" onClick={handleLogout}>
          <LogOut className="h-5 w-5" />
          <span className="sr-only">Logout</span>
        </Button>
      </div>
    </header>
  );
}
