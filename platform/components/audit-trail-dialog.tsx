'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';

interface AuditLog {
  id: string;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  user: string;
  role: string;
  timestamp: string;
  reason?: string;
}

// Mock Data
const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'LOG-001',
    action: 'Create',
    user: 'Dr. Sarah Smith',
    role: 'Investigator',
    timestamp: '2024-01-29T10:00:00Z',
    reason: 'Initial Entry'
  },
  {
    id: 'LOG-002',
    action: 'Update',
    field: 'Date of Birth',
    oldValue: '1980-01-01',
    newValue: '1980-01-15',
    user: 'John Doe',
    role: 'CRC',
    timestamp: '2024-01-29T10:05:00Z',
    reason: 'Correction per source doc'
  },
  {
    id: 'LOG-003',
    action: 'Query Opened',
    field: 'Gender',
    user: 'Jane Monitor',
    role: 'CRA',
    timestamp: '2024-01-29T14:30:00Z',
    reason: 'Discrepancy with ID card'
  }
];

interface AuditTrailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  context?: string; // e.g., "Demographics Form" or specific field name
}

export function AuditTrailDialog({ open, onOpenChange, context }: AuditTrailProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Audit Trail</DialogTitle>
          <DialogDescription>
            Historical record of changes for: <span className="font-medium text-foreground">{context || 'Current Context'}</span>
          </DialogDescription>
        </DialogHeader>
        
        <div className="rounded-md border mt-4">
            <ScrollArea className="h-[300px]">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[150px]">Date/Time</TableHead>
                            <TableHead>User (Role)</TableHead>
                            <TableHead>Action</TableHead>
                            <TableHead>Changes</TableHead>
                            <TableHead>Reason</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {MOCK_AUDIT_LOGS.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="text-xs text-muted-foreground">
                                    {format(new Date(log.timestamp), 'dd/MM/yyyy HH:mm')}
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">{log.user}</span>
                                        <span className="text-xs text-muted-foreground">{log.role}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline">{log.action}</Badge>
                                </TableCell>
                                <TableCell className="text-sm">
                                    {log.field && (
                                        <div className="grid gap-1">
                                            <span className="font-semibold">{log.field}</span>
                                            {log.oldValue && <div className="text-red-500 text-xs line-through">{log.oldValue}</div>}
                                            {log.newValue && <div className="text-green-600 text-xs">{log.newValue}</div>}
                                        </div>
                                    )}
                                    {!log.field && <span className="text-muted-foreground">-</span>}
                                </TableCell>
                                <TableCell className="text-sm italic text-muted-foreground">
                                    {log.reason || '-'}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
