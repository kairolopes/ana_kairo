'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Folder, FileText, Upload, Search, Download, Clock, MoreHorizontal, Sparkles } from 'lucide-react';

// Mock TMF Structure (DIA Reference Model simplified)
const TMF_STRUCTURE = [
  {
    id: 'zone-01',
    name: 'Zone 01: Trial Management',
    sections: [
      { id: '01.01', name: '01.01 Trial Management Plan' },
      { id: '01.02', name: '01.02 Trial Budget and Finance' }
    ]
  },
  {
    id: 'zone-02',
    name: 'Zone 02: Central Trial Documents',
    sections: [
      { id: '02.01', name: '02.01 Investigator Brochure' },
      { id: '02.02', name: '02.02 Protocol and Amendments' },
      { id: '02.03', name: '02.03 Sample Case Report Form (CRF)' }
    ]
  },
  {
    id: 'zone-03',
    name: 'Zone 03: Regulatory',
    sections: [
      { id: '03.01', name: '03.01 Regulatory Authorities Authorisation' },
      { id: '03.02', name: '03.02 Ethics Committee Opinion' }
    ]
  },
  {
    id: 'zone-05',
    name: 'Zone 05: Site Management',
    sections: [
      { id: '05.01', name: '05.01 Site Selection' },
      { id: '05.02', name: '05.02 Site Initiation' }
    ]
  }
];

const RECENT_DOCS = [
  { name: 'Protocol_v2.0_Signed.pdf', zone: 'Zone 02', date: '2024-01-28', uploader: 'Study Manager' },
  { name: 'FDA_Submission_Ack.pdf', zone: 'Zone 03', date: '2024-01-27', uploader: 'Regulatory Affairs' },
  { name: 'Site_101_Contract.pdf', zone: 'Zone 05', date: '2024-01-25', uploader: 'CRA 01' },
];

export default function ETMFPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">eTMF Master File</h1>
          <p className="text-muted-foreground">Electronic Trial Master File based on DIA Reference Model.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" /> Manual Upload
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Sparkles className="mr-2 h-4 w-4" /> Smart Upload (AI)
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: TMF Structure */}
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Folder Structure</CardTitle>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search folders..."
                        className="pl-8"
                    />
                </div>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {TMF_STRUCTURE.map((zone) => (
                        <AccordionItem key={zone.id} value={zone.id}>
                            <AccordionTrigger className="hover:no-underline">
                                <div className="flex items-center gap-2">
                                    <Folder className="h-4 w-4 text-blue-600" />
                                    <span>{zone.name}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="flex flex-col gap-1 pl-6">
                                    {zone.sections.map((section) => (
                                        <Button 
                                            key={section.id} 
                                            variant="ghost" 
                                            className="justify-start h-8 font-normal text-muted-foreground hover:text-foreground"
                                        >
                                            <Folder className="mr-2 h-3 w-3" />
                                            {section.name}
                                        </Button>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>

        {/* Right Column: Recent Activity & Stats */}
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Completeness</CardTitle>
                    <CardDescription>Overall TMF health</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-green-600">85%</div>
                    <p className="text-xs text-muted-foreground mt-1">Expected: 80% at this milestone</p>
                    <div className="mt-4 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-[85%]" />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Documents</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                    {RECENT_DOCS.map((doc, i) => (
                        <div key={i} className="flex items-center gap-4 rounded-lg border p-3">
                            <div className="rounded-full bg-blue-50 p-2">
                                <FileText className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">{doc.name}</p>
                                <p className="text-xs text-muted-foreground">{doc.zone} • {doc.date}</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" className="w-full mt-2">View All Activity</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
