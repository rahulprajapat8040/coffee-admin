import { Menu } from "lucide-react";

import { UserProfile } from "./user-profile";

export const AppHeader = () => {
  return (
    <header className="flex h-16 items-center gap-3 border-b bg-card px-5 lg:px-8">
      <button className="lg:hidden" aria-label="Open navigation">
        <Menu className="h-5 w-5" />
      </button>
      <p className="text-sm text-muted-foreground">Coffee shop operations</p>
      <div className="ml-auto flex items-center gap-3">
        <UserProfile />
      </div>
    </header>
  );
};
