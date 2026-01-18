"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useBlueprints } from "@/hooks/useBlueprints";
import { BlueprintEditor } from "@/components/blueprints/BlueprintEditor";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";

export default function EditBlueprintPage() {
  const params = useParams();
  const router = useRouter();
  const { blueprints } = useBlueprints();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
      return null; 
  }

  const blueprint = blueprints.find(b => b.id === params?.id);

  if (!blueprint) {
    // Only show "Not Found" if we are sure blueprints have loaded (length check or separate loading state from hook)
    // Since useLocalStorage provides initialValue [], we might show "Not Found" falsely if data isn't in yet?
    // But useLocalStorage is sync for localStorage.
    // So if blueprints is empty, it might genuinely be empty or cleared.
    // Let's assume if it's not found, it's not found.
    return (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
            <h1 className="text-xl font-semibold">Blueprint Not Found</h1>
            <p className="text-muted-foreground">The blueprint you are trying to edit does not exist.</p>
            <Button onClick={() => router.push('/blueprints')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blueprints
            </Button>
        </div>
    );
  }

  return (
    <PageTransition>
        <div className="mb-6">
            <Button variant="ghost" size="sm" onClick={() => router.push('/blueprints')} className="text-muted-foreground hover:text-foreground pl-0">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to List
            </Button>
        </div>
        {/* Pass key to force re-mount if ID changes, though params.id usually implies page reload or nav */}
        <BlueprintEditor key={blueprint.id} initialBlueprint={blueprint} />
    </PageTransition>
  );
}
