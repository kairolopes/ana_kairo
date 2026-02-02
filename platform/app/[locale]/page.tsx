import {useTranslations} from 'next-intl';
import { Link } from '@/i18n/routing';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, AlertCircle, FileText, CheckCircle, FolderOpen, Database, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const t = useTranslations('Index'); // In a real app, create a Dashboard namespace

  // Mock data based on the DOCX requirements
  const stats = [
    {
      title: "Active Participants",
      value: "1,234",
      description: "+20% from last month",
      icon: Users,
      color: "text-blue-600",
      href: "/participants"
    },
    {
      title: "Open Queries",
      value: "23",
      description: "Requires attention",
      icon: AlertCircle, // The "Eye" or Alert icon mentioned in docs
      color: "text-red-600",
      href: "/queries"
    },
    {
      title: "Completed eCRFs",
      value: "85%",
      description: "Study progress",
      icon: FileText,
      color: "text-green-600",
      href: "/ecrf"
    },
    {
      title: "Pending Signatures",
      value: "12",
      description: "Investigator action needed",
      icon: CheckCircle,
      color: "text-orange-600",
      href: "/ecrf"
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      {/* Quick Access Modules */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/participants">
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer border-l-4 border-l-blue-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">EDC</CardTitle>
                    <Database className="h-5 w-5 text-blue-500" />
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Electronic Data Capture</p>
                    <div className="mt-4 flex items-center text-sm font-medium text-blue-600">
                        Manage Subjects <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                </CardContent>
            </Card>
        </Link>
        <Link href="/etmf">
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer border-l-4 border-l-purple-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">eTMF</CardTitle>
                    <FolderOpen className="h-5 w-5 text-purple-500" />
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Master File Documents</p>
                    <div className="mt-4 flex items-center text-sm font-medium text-purple-600">
                        Upload Files <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                </CardContent>
            </Card>
        </Link>
        <Link href="/ctms">
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer border-l-4 border-l-orange-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-bold">CTMS</CardTitle>
                    <BarChart3 className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Clinical Trial Management</p>
                    <div className="mt-4 flex items-center text-sm font-medium text-orange-600">
                        Monitor Sites <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                </CardContent>
            </Card>
        </Link>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Link href={stat.href} key={index}>
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                    {stat.description}
                </p>
                </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recruitment Progress</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
              {/* Placeholder for a Chart */}
              Chart Component Placeholder (Recruitment over time)
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      New query opened on Subject 00{i}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      2 hours ago
                    </p>
                  </div>
                  <div className="ml-auto font-medium text-red-600">Urgent</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
