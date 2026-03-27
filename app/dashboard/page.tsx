import { StatsCard } from "@/components/dashboard/stats-card";
import { UsersLineChart } from "@/components/dashboard/line-chart";
import { PlanPieChart } from "@/components/dashboard/pie-chart";
import { RecentUsers } from "@/components/dashboard/recent-users";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const stats = [
    { title: "Users", value: "1,240" },
    { title: "Revenue", value: "$12,400" },
    { title: "Active", value: "320" },
    { title: "Growth", value: "+12%" },
  ];

  return (
    <div className="p-6 space-y-6">

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-5 h-[350px]">
            <h3 className="mb-4 font-semibold">User Growth</h3>
            <UsersLineChart />
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-5 h-[350px]">
            <h3 className="font-semibold text-base mb-4">
              Plan Distribution
            </h3>
            <PlanPieChart />
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-5">
          <h3 className="text-lg font-semibold mb-4">
            Recent Users
          </h3>
          <RecentUsers />
        </CardContent>
      </Card>

    </div>
  );
}