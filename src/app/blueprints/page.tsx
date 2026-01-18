"use client";

import { useBlueprints } from "@/hooks/useBlueprints";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Plus, FileText, Trash2, Edit } from "lucide-react";

export default function BlueprintsPage() {
  const { blueprints, deleteBlueprint } = useBlueprints();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Blueprints</h1>
            <p className="text-sm text-muted-foreground mt-1">Create and manage your contract templates.</p>
        </div>
        <Link href="/blueprints/new">
          <Button size="sm" className="gap-2 h-9">
            <Plus className="h-4 w-4" />
            Create Blueprint
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {blueprints.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center text-muted-foreground bg-muted/5 rounded-xl border border-dashed border-border">
                <div className="h-12 w-12 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                     <FileText className="h-6 w-6 opacity-50" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">No blueprints yet</h3>
                <p className="mb-4 text-sm max-w-xs mx-auto">Create your first contract template to get started.</p>
                <Link href="/blueprints/new">
                    <Button variant="outline" size="sm">Create Blueprint</Button>
                </Link>
            </div>
        ) : (
            blueprints.map((blueprint) => (
            <Card key={blueprint.id} className="hover:shadow-sm transition-all border bg-card group">
                <CardHeader className="pb-3">
                <CardTitle className="flex items-start justify-between text-base font-medium">
                    <span className="truncate" title={blueprint.name}>{blueprint.name}</span>
                </CardTitle>
                <CardDescription className="text-xs">
                    {blueprint.fields.length} fields • Created {new Date(blueprint.createdAt).toLocaleDateString()}
                </CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-end gap-2 pt-0 pb-4 px-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:text-destructive hover:bg-destructive/10"
                        onClick={() => deleteBlueprint(blueprint.id)}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                    <Link href={`/blueprints/${blueprint.id}/edit`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                             <Edit className="h-4 w-4" />
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
            ))
        )}
      </div>
    </div>
  );
}
