// components/dashboard/recent-users.tsx
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const users = [
    { name: "Saurav", email: "saurav@mail.com" },
    { name: "Rahul", email: "rahul@mail.com" },
];

export function RecentUsers() {
    return (
        <div className="mt-6">
            {/* <h3 className="text-lg font-semibold mb-3">Recent Users</h3> */}
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user, i) => (
                        <TableRow key={i}>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}