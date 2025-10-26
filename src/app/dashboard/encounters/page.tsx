import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { encounters } from "@/lib/data";

const getStatusVariant = (status: 'Completed' | 'In-progress' | 'Scheduled') => {
    switch (status) {
        case 'Completed':
            return 'default';
        case 'In-progress':
            return 'secondary';
        case 'Scheduled':
            return 'outline';
        default:
            return 'default';
    }
}


export default function EncountersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Encounters</CardTitle>
        <CardDescription>A list of all patient encounters.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Practitioner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {encounters.map((enc) => (
              <TableRow key={enc.id}>
                <TableCell>
                  <div className="font-medium">{enc.patientName}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    ID: {enc.patientId}
                  </div>
                </TableCell>
                <TableCell>{enc.type}</TableCell>
                <TableCell>{enc.practitioner}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(enc.status)}>{enc.status}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {enc.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
