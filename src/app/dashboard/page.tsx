import {
  Card,
  CardContent,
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
import { Badge } from "@/components/ui/badge";
import {
  patients,
  observations,
  encounters,
  auditLogs,
  Observation,
} from "@/lib/data";
import { ArrowUpRight, Users, HeartPulse, ClipboardList, Activity } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const recentObservations: Observation[] = observations.slice(0, 5);

export default function DashboardPage() {
  const totalPatients = patients.length;
  const whoopObservations = observations.filter(
    (o) => o.source === "Whoop"
  ).length;
  const totalEncounters = encounters.length;
  
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPatients}</div>
            <p className="text-xs text-muted-foreground">
              +5 new patients this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Whoop Observations
            </CardTitle>
            <HeartPulse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{whoopObservations}</div>
            <p className="text-xs text-muted-foreground">
              +150 new records today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Encounters
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEncounters}</div>
            <p className="text-xs text-muted-foreground">
              +10 this week
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-1">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Observations</CardTitle>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/observations">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentObservations.map((obs) => (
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
                      <Badge variant={obs.source === 'Whoop' ? 'default' : 'secondary'} className={obs.source === 'Whoop' ? 'bg-primary/80' : ''}>
                        {obs.source}
                      </Badge>
                    </TableCell>
                    <TableCell>{obs.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
