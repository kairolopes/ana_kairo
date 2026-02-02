'use client';

import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge'; // I'll need to install badge or use a mock if not available, but I should install it properly.
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'; // Need to install tabs
import { ArrowLeft, FileText, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useState, use } from 'react';

// Mock Data for Visits and Forms
const visitsData = [
  {
    id: 'v1',
    name: 'Screening Visit',
    date: '2024-01-15',
    status: 'Completed',
    forms: [
      { id: 'f1', name: 'Informed Consent', status: 'Completed', signed: true, queries: 0 },
      { id: 'f2', name: 'Demographics', status: 'Completed', signed: true, queries: 0 },
      { id: 'f3', name: 'Medical History', status: 'In Progress', signed: false, queries: 1 },
    ]
  },
  {
    id: 'v2',
    name: 'Baseline (Day 1)',
    date: '2024-02-01',
    status: 'In Progress',
    forms: [
      { id: 'f4', name: 'Vital Signs', status: 'Not Started', signed: false, queries: 0 },
      { id: 'f5', name: 'Physical Exam', status: 'Not Started', signed: false, queries: 0 },
    ]
  }
];

export default function ParticipantDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('visits');

  return (
    <div className="flex flex-col gap-6">
      {/* Header with Back Button and Subject Info */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Subject {id}</h1>
          <p className="text-sm text-muted-foreground">Site 101 - Sao Paulo • Active</p>
        </div>
        <div className="ml-auto flex gap-2">
            {/* Quick Actions */}
            <Button>Schedule Next Visit</Button>
        </div>
      </div>

      {/* Tabs for Visits, Queries, Documents (eTMF link) */}
      <Tabs defaultValue="visits" className="w-full">
        <TabsList>
          <TabsTrigger value="visits">Visits & Forms</TabsTrigger>
          <TabsTrigger value="queries">Queries (1)</TabsTrigger>
          <TabsTrigger value="documents">Documents (eTMF)</TabsTrigger>
        </TabsList>
        
        <TabsContent value="visits" className="mt-4">
          <div className="grid gap-6">
            {visitsData.map((visit) => (
              <Card key={visit.id}>
                <CardHeader className="bg-gray-50/50 dark:bg-gray-800/50 py-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      {visit.name}
                      <span className="text-xs font-normal text-muted-foreground">({visit.date})</span>
                    </CardTitle>
                    <div className="flex items-center gap-2">
                         <span className={`text-xs px-2 py-1 rounded-full ${
                             visit.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                         }`}>
                             {visit.status}
                         </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y">
                        {visit.forms.map(form => (
                            <div key={form.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                                 onClick={() => console.log('Navigate to form', form.id)}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${
                                        form.status === 'Completed' ? 'bg-green-100 text-green-600' : 
                                        form.status === 'In Progress' ? 'bg-yellow-100 text-yellow-600' :
                                        'bg-gray-100 text-gray-400'
                                    }`}>
                                        <FileText className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm">{form.name}</div>
                                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                                            Status: {form.status}
                                            {form.signed && <span className="flex items-center text-green-600 ml-2"><CheckCircle className="h-3 w-3 mr-0.5"/> Signed</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    {form.queries > 0 && (
                                        <div className="flex items-center gap-1 text-red-600 text-xs font-bold bg-red-50 px-2 py-1 rounded">
                                            <AlertCircle className="h-3 w-3" />
                                            {form.queries} Query
                                        </div>
                                    )}
                                    <Button variant="ghost" size="sm">Open</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="queries">
            <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                    Queries list component would go here.
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="documents">
             <Card>
                <CardContent className="p-8 text-center text-muted-foreground">
                    eTMF Integration: Documents for this subject would be listed here.
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
