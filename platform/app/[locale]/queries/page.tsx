'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Filter, MessageSquare, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

// Mock data for queries
const MOCK_QUERIES = [
  {
    id: 'QRY-2024-001',
    site: 'Site 101 - General Hospital',
    subject: '101-001',
    visit: 'Screening',
    field: 'Date of Birth',
    text: 'DOB matches Informed Consent date. Please verify.',
    status: 'Open',
    severity: 'High',
    createdDate: '2024-01-15',
    createdBy: 'Data Manager (DM)'
  },
  {
    id: 'QRY-2024-002',
    site: 'Site 101 - General Hospital',
    subject: '101-002',
    visit: 'Week 4',
    field: 'Concomitant Meds',
    text: 'Missing dosage unit.',
    status: 'Answered',
    severity: 'Medium',
    createdDate: '2024-01-20',
    createdBy: 'Monitor (CRA)'
  },
  {
    id: 'QRY-2024-003',
    site: 'Site 102 - University Clinic',
    subject: '102-005',
    visit: 'Baseline',
    field: 'Inclusion Criteria #3',
    text: 'Value out of range but marked as met.',
    status: 'Closed',
    severity: 'High',
    createdDate: '2024-01-10',
    createdBy: 'System (Auto)'
  },
  {
    id: 'QRY-2024-004',
    site: 'Site 101 - General Hospital',
    subject: '101-001',
    visit: 'Screening',
    field: 'Demographics',
    text: 'Ethnicity mismatch with source.',
    status: 'Open',
    severity: 'Low',
    createdDate: '2024-01-28',
    createdBy: 'Monitor (CRA)'
  },
];

export default function QueriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredQueries = MOCK_QUERIES.filter(query => {
    const matchesSearch = 
      query.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || query.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open': return 'bg-red-100 text-red-800 border-red-200';
      case 'answered': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'closed': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Query Management</h1>
          <p className="text-muted-foreground">Manage and resolve data discrepancies across all sites.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">
                <ArrowUpRight className="mr-2 h-4 w-4" /> Export Report
            </Button>
            <Button>
                <MessageSquare className="mr-2 h-4 w-4" /> Batch Close
            </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Queries</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_QUERIES.filter(q => q.status === 'Open').length}</div>
            <p className="text-xs text-muted-foreground">Requires immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Answered Queries</CardTitle>
            <MessageSquare className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_QUERIES.filter(q => q.status === 'Answered').length}</div>
            <p className="text-xs text-muted-foreground">Waiting for review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Closed Queries</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_QUERIES.filter(q => q.status === 'Closed').length}</div>
            <p className="text-xs text-muted-foreground">Resolved successfully</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search queries by ID, Subject, or Text..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                        <Filter className="mr-2 h-4 w-4" />
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="answered">Answered</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardContent>
      </Card>

      {/* Queries Table */}
      <Card>
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Site / Subject</TableHead>
                        <TableHead>Visit / Field</TableHead>
                        <TableHead>Query Text</TableHead>
                        <TableHead>Created By</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredQueries.map((query) => (
                        <TableRow key={query.id}>
                            <TableCell className="font-medium">{query.id}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={getStatusColor(query.status)}>
                                    {query.status}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col">
                                    <span className="font-medium">{query.subject}</span>
                                    <span className="text-xs text-muted-foreground">{query.site}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col">
                                    <span className="font-medium">{query.field}</span>
                                    <span className="text-xs text-muted-foreground">{query.visit}</span>
                                </div>
                            </TableCell>
                            <TableCell className="max-w-[300px]">
                                <p className="truncate" title={query.text}>{query.text}</p>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col">
                                    <span className="text-sm">{query.createdBy}</span>
                                    <span className="text-xs text-muted-foreground">{query.createdDate}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="sm">View</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
