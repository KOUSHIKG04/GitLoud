"use client";

import { AuthRequiredDialog } from "@/components/AuthRequiredDialog";
import { cn } from "@repo/ui/lib/utils";
import { useUser } from "@clerk/nextjs";
import { Button } from "@repo/ui/components/button";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DashboardGetStartedButton({
  className,
}: {
  className?: string;
}) {
  const { push } = useRouter();
  const { isLoaded, isSignedIn } = useUser();
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

  function openDashboard() {
    if (!isLoaded) {
      return;
    }

    if (!isSignedIn) {
      setLoginDialogOpen(true);
      return;
    }

    push("/dashboard");
  }

  return (
    <>
      <Button
        type="button"
        onClick={openDashboard}
        disabled={!isLoaded}
        className={cn(
          "active:scale-98 font-semibold tracking-wider text-black",
          className,
        )}
        variant="default"
      >
        GET STARTED
      </Button>

      <AuthRequiredDialog
        open={loginDialogOpen}
        onOpenChange={setLoginDialogOpen}
      />
    </>
  );
}
