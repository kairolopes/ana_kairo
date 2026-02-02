import { Link } from '@/i18n/routing';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, User } from "lucide-react";

export default function ECRFListPage() {
  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">eCRFs Library</h1>
            <p className="text-muted-foreground">Select a form to enter data</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
             <Link href="/ecrf/demographics">
                <Card className="hover:bg-accent/50 transition-colors cursor-pointer border-l-4 border-l-blue-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5" /> Demographics
                        </CardTitle>
                        <CardDescription>Subject basic information</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button variant="secondary" className="w-full">Open Form</Button>
                    </CardContent>
                </Card>
             </Link>
             
             <Card className="opacity-50 border-dashed">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" /> Vital Signs
                        </CardTitle>
                        <CardDescription>Coming soon...</CardDescription>
                    </CardHeader>
            </Card>

            <Card className="opacity-50 border-dashed">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" /> Medical History
                        </CardTitle>
                        <CardDescription>Coming soon...</CardDescription>
                    </CardHeader>
            </Card>
        </div>
    </div>
  );
}
