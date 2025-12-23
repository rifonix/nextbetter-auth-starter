import { getUserListings } from "@/app/actions/listings";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusCircle, Edit, Eye } from "lucide-react";
import Link from "next/link";

export default async function DashboardListingsPage() {
  const listings = await getUserListings();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Listings</h1>
        <Button asChild>
          <Link href="/submit">
            <PlusCircle className="mr-2 h-4 w-4" /> Add New MCP
          </Link>
        </Button>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Views</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listings.map((listing) => (
              <TableRow key={listing.id}>
                <TableCell className="font-medium">{listing.name}</TableCell>
                <TableCell>
                  <Badge variant={
                    listing.status === "published" ? "default" :
                    listing.status === "pending" ? "outline" : "destructive"
                  }>
                    {listing.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {/* Placeholder for view count - would join with analytics in real query */}
                  --
                </TableCell>
                <TableCell className="flex gap-2">
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/submit?edit=${listing.id}`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                  {listing.status === "published" && (
                    <Button size="sm" variant="ghost" asChild>
                        <Link href={`/mcp/${listing.slug}`} target="_blank">
                        <Eye className="h-4 w-4" />
                        </Link>
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {listings.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                  You haven't submitted any MCP servers yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
