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
import { observations } from "@/lib/data";

export default function ObservationsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Observations</CardTitle>
        <CardDescription>
          A list of all patient observations, including clinical and wearable
          data.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Source</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {observations.map((obs) => (
              <TableRow key={obs.id}>
                <TableCell>
                  <div className="font-medium">{obs.patientName}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    ID: {obs.patientId}
                  </div>
                </TableCell>
                <TableCell>{obs.type}</TableCell>
                <TableCell>
                  {obs.value} {obs.unit}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={obs.source === "Whoop" ? "default" : "secondary"}
                    className={
                      obs.source === "Whoop"
                        ? "bg-primary/80 hover:bg-primary"
                        : ""
                    }
                  >
                    {obs.source}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {obs.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
