import { useState } from "react";

// Auth completely removed - no backend connection
export const useAuth = () => {
  const [user] = useState<any | null>(null);
  const [session] = useState<any | null>(null);
  const [loading] = useState(false);

  return { user, session, loading };
};
