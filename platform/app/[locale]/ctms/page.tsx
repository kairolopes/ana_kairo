'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, TrendingUp, Users, AlertTriangle, CheckCircle, Clock, ShieldAlert } from 'lucide-react';

const SITES = [
  {
    id: '101',
    name: 'General Hospital',
    pi: 'Dr. Sarah Smith',
    location: 'New York, USA',
    status: 'Active',
    recruitment: { current: 45, target: 50 },
    lastMonitoring: '2024-01-15',
    nextMonitoring: '2024-02-15',
    issues: 2,
    riskScore: 'Low'
  },
  {
    id: '102',
    name: 'University Clinic',
    pi: 'Dr. James Wilson',
    location: 'London, UK',
    status: 'Active',
    recruitment: { current: 28, target: 40 },
    lastMonitoring: '2024-01-20',
    nextMonitoring: '2024-02-20',
    issues: 0,
    riskScore: 'Low'
  },
  {
    id: '103',
    name: 'Berlin Medical Center',
    pi: 'Dr. Hans Muller',
    location: 'Berlin, DE',
    status: 'Initiating',
    recruitment: { current: 0, target: 30 },
    lastMonitoring: 'N/A',
    nextMonitoring: '2024-02-01',
    issues: 1,
    riskScore: 'Medium'
  },
  {
    id: '104',
    name: 'Tokyo Central',
    pi: 'Dr. Kenji Tanaka',
    location: 'Tokyo, JP',
    status: 'Active',
    recruitment: { current: 5, target: 50 },
    lastMonitoring: '2023-12-10',
    nextMonitoring: '2024-01-10',
    issues: 8,
    riskScore: 'High'
  }
];

const MILESTONES = [
  { name: 'First Patient In (FPI)', date: '2023-11-01', status: 'completed' },
  { name: 'Site Initiation All Sites', date: '2024-02-28', status: 'in_progress' },
  { name: 'Interim Analysis', date: '2024-06-15', status: 'pending' },
  { name: 'Last Patient Last Visit', date: '2024-12-31', status: 'pending' },
];

export default function CTMSPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Study Management (CTMS)</h1>
          <p className="text-muted-foreground">Oversight of sites, enrollment, and monitoring activities.</p>
        </div>
        <Button>
            <Calendar className="mr-2 h-4 w-4" /> Schedule Visit
        </Button>
      </div>

      {/* High Level Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Enrollment</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">78 / 170</div>
                <Progress value={(78/170)*100} className="mt-2 h-2" />
                <p className="text-xs text-muted-foreground mt-2">45% of global target met</p>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Sites</CardTitle>
                <MapPin className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">13 / 16</div>
                <p className="text-xs text-muted-foreground">3 sites in initiation</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Protocol Deviations</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">13</div>
                <p className="text-xs text-muted-foreground">4 Major, 9 Minor</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monitoring Adherence</CardTitle>
                <TrendingUp className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">92%</div>
                <p className="text-xs text-muted-foreground">Visits completed on time</p>
            </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sites" className="w-full">
        <TabsList>
            <TabsTrigger value="sites">Site Status</TabsTrigger>
            <TabsTrigger value="rbm">Risk-Based Monitoring (RBM)</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="team">Study Team</TabsTrigger>
        </TabsList>

        <TabsContent value="sites" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SITES.map(site => (
                    <Card key={site.id} className="overflow-hidden">
                        <CardHeader className="bg-gray-50/50 pb-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-base">{site.name}</CardTitle>
                                    <CardDescription>Site ID: {site.id}</CardDescription>
                                </div>
                                <Badge variant={site.status === 'Active' ? 'default' : 'secondary'}>
                                    {site.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-6 grid gap-4">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{site.pi.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div className="text-sm">
                                    <p className="font-medium">PI: {site.pi}</p>
                                    <p className="text-muted-foreground">{site.location}</p>
                                </div>
                            </div>
                            
                            <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>Recruitment</span>
                                    <span className="font-medium">{site.recruitment.current} / {site.recruitment.target}</span>
                                </div>
                                <Progress value={(site.recruitment.current / site.recruitment.target) * 100} />
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm pt-2 border-t">
                                <div>
                                    <p className="text-muted-foreground">Last Visit</p>
                                    <p>{site.lastMonitoring}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Next Visit</p>
                                    <p className="font-medium text-blue-600">{site.nextMonitoring}</p>
                                </div>
                            </div>
                            
                            {site.issues > 0 && (
                                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-2 rounded">
                                    <AlertTriangle className="h-4 w-4" />
                                    <span>{site.issues} open issues requiring attention</span>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </TabsContent>

        <TabsContent value="rbm">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShieldAlert className="h-5 w-5 text-orange-600" />
                        Risk-Based Monitoring Dashboard
                    </CardTitle>
                    <CardDescription>
                        AI-driven risk assessment based on Key Risk Indicators (KRIs) like query rate, enrollment speed, and AE reporting.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {SITES.map(site => (
                            <div key={site.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-white
                                        ${site.riskScore === 'High' ? 'bg-red-500' : 
                                          site.riskScore === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                                        {site.riskScore[0]}
                                    </div>
                                    <div>
                                        <p className="font-medium">{site.name} ({site.id})</p>
                                        <p className="text-sm text-muted-foreground">KRIs: {site.issues} deviations, {site.recruitment.current} patients</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <Badge variant="outline" className={
                                        site.riskScore === 'High' ? 'text-red-600 border-red-200 bg-red-50' :
                                        site.riskScore === 'Medium' ? 'text-yellow-600 border-yellow-200 bg-yellow-50' :
                                        'text-green-600 border-green-200 bg-green-50'
                                    }>
                                        {site.riskScore} Risk
                                    </Badge>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {site.riskScore === 'High' ? 'Immediate On-site Visit Required' : 
                                         site.riskScore === 'Medium' ? 'Remote Monitoring Recommended' : 'Routine Monitoring'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="milestones">
            <Card>
                <CardHeader>
                    <CardTitle>Study Timeline</CardTitle>
                    <CardDescription>Key project milestones and projected dates</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative space-y-8 pl-8 before:absolute before:left-3 before:top-2 before:h-[90%] before:w-0.5 before:bg-gray-200">
                        {MILESTONES.map((milestone, idx) => (
                            <div key={idx} className="relative">
                                <div className={`absolute -left-[2.15rem] flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white
                                    ${milestone.status === 'completed' ? 'border-green-600 text-green-600' : 
                                      milestone.status === 'in_progress' ? 'border-blue-600 text-blue-600' : 'border-gray-300 text-gray-300'}`}
                                >
                                    {milestone.status === 'completed' && <CheckCircle className="h-3 w-3" />}
                                    {milestone.status === 'in_progress' && <Clock className="h-3 w-3" />}
                                    {milestone.status === 'pending' && <div className="h-2 w-2 rounded-full bg-gray-300" />}
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm font-medium">{milestone.name}</span>
                                    <span className="text-xs text-muted-foreground">{milestone.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
