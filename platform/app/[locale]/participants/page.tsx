'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Search, Filter, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Mock Data
const initialParticipantsData = [
  { id: '101-001', site: 'Site 101 - Sao Paulo', status: 'Active', enrollmentDate: '2024-01-15', lastVisit: '2024-02-10', queries: 0 },
  { id: '101-002', site: 'Site 101 - Sao Paulo', status: 'Screening', enrollmentDate: '2024-02-01', lastVisit: '2024-02-01', queries: 2 },
  { id: '102-001', site: 'Site 102 - Rio de Janeiro', status: 'Completed', enrollmentDate: '2023-11-20', lastVisit: '2024-01-20', queries: 0 },
  { id: '102-002', site: 'Site 102 - Rio de Janeiro', status: 'Active', enrollmentDate: '2024-01-05', lastVisit: '2024-02-12', queries: 1 },
  { id: '103-001', site: 'Site 103 - Curitiba', status: 'Withdrawn', enrollmentDate: '2023-12-10', lastVisit: '2024-01-10', queries: 5 },
];

export default function ParticipantsPage() {
  const [participants, setParticipants] = useState(initialParticipantsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [siteFilter, setSiteFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newParticipant, setNewParticipant] = useState({
    id: '',
    site: '',
    status: 'Screening',
    enrollmentDate: '',
  });

  const handleAddParticipant = () => {
    if (!newParticipant.id || !newParticipant.site) return;
    
    const participantToAdd = {
      ...newParticipant,
      lastVisit: '-',
      queries: 0
    };
    
    setParticipants([...participants, participantToAdd]);
    setIsAddDialogOpen(false);
    setNewParticipant({
      id: '',
      site: '',
      status: 'Screening',
      enrollmentDate: '',
    });
  };

  const filteredParticipants = participants.filter(p => {
    const matchesSearch = p.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.site.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSite = siteFilter === 'all' || p.site === siteFilter;
    return matchesSearch && matchesSite;
  });

  const sites = Array.from(new Set(participants.map(p => p.site)));
  // Add hardcoded sites for selection in modal if they don't exist in current data
  const availableSites = Array.from(new Set([...sites, 'Site 101 - Sao Paulo', 'Site 102 - Rio de Janeiro', 'Site 103 - Curitiba']));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Participants</h1>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Participant
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Participant</DialogTitle>
              <DialogDescription>
                Enter the details of the new participant here. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="id" className="text-right">
                  Subject ID
                </Label>
                <Input
                  id="id"
                  value={newParticipant.id}
                  onChange={(e) => setNewParticipant({...newParticipant, id: e.target.value})}
                  placeholder="Ex: 101-003 (Auto-generated)"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="site" className="text-right">
                  Site
                </Label>
                <Select 
                  value={newParticipant.site} 
                  onValueChange={(value) => setNewParticipant({...newParticipant, site: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select site" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSites.map(site => (
                      <SelectItem key={site} value={site}>{site}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">
                  Status
                </Label>
                <Select 
                  value={newParticipant.status} 
                  onValueChange={(value) => setNewParticipant({...newParticipant, status: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Screening">Screening</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Withdrawn">Withdrawn</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right">
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={newParticipant.enrollmentDate}
                  onChange={(e) => setNewParticipant({...newParticipant, enrollmentDate: e.target.value})}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleAddParticipant}>Save Participant</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subject List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by Subject ID or Site..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-[200px]">
              <Select value={siteFilter} onValueChange={setSiteFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Site" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sites</SelectItem>
                  {sites.map(site => (
                    <SelectItem key={site} value={site}>{site}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject ID</TableHead>
                  <TableHead>Site</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Enrollment Date</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead className="text-center">Open Queries</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredParticipants.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No participants found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredParticipants.map((participant) => (
                    <TableRow key={participant.id}>
                      <TableCell className="font-medium">{participant.id}</TableCell>
                      <TableCell>{participant.initials}</TableCell>
                      <TableCell>{participant.site}</TableCell>
                      <TableCell>
                        <Badge variant={
                          participant.status === 'Active' ? 'default' :
                          participant.status === 'Completed' ? 'secondary' :
                          participant.status === 'Withdrawn' ? 'destructive' :
                          'outline'
                        } className={
                          participant.status === 'Active' ? 'bg-green-600 hover:bg-green-700' :
                          participant.status === 'Completed' ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''
                        }>
                          {participant.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{participant.enrollmentDate}</TableCell>
                      <TableCell>{participant.lastVisit}</TableCell>
                      <TableCell className="text-center">
                        {participant.queries > 0 ? (
                          <span className="inline-flex items-center gap-1 text-red-600 font-bold">
                            {participant.queries} <Eye className="h-4 w-4" />
                          </span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">View</Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
