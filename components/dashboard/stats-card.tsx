import { Card, CardContent } from "@/components/ui/card";

interface Props {
    title: string;
    value: string;
}

export function StatsCard({ title, value }: Props) {
    return (
        <Card className="shadow-sm hover:shadow-md transition rounded-2xl border bg-white">
            <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{title}</p>
                <h2 className="text-3xl font-semibold mt-2 tracking-tight">
                    {value}
                </h2>
            </CardContent>
        </Card>
    );
}