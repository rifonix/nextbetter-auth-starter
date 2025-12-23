'use client';

import { getAdminListings, updateListingStatus, toggleVerification, toggleOfficial } from "@/app/actions/admin";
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
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import Link from "next/link";
import { Eye } from "lucide-react";

export default function AdminListingsPage() {
  const [listings, setListings] = useState<any[]>([]);

  useEffect(() => {
    getAdminListings().then(setListings);
  }, []);

  const handleStatusChange = async (id: string, newStatus: any) => {
    const result = await updateListingStatus(id, newStatus);
    if (result.success) {
      toast.success(`Status updated to ${newStatus}`);
      getAdminListings().then(setListings);
    }
  };

  const handleVerificationToggle = async (id: string, checked: boolean) => {
    const result = await toggleVerification(id, checked);
    if (result.success) {
       toast.success(checked ? "Verified" : "Unverified");
       getAdminListings().then(setListings);
    }
  };

  const handleOfficialToggle = async (id: string, checked: boolean) => {
    const result = await toggleOfficial(id, checked);
    if (result.success) {
       toast.success(checked ? "Official" : "Unofficial");
       getAdminListings().then(setListings);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin: Manage Listings</h1>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead>Official</TableHead>
              <TableHead>View</TableHead>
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
                <TableCell className="space-x-2">
                    {listing.status === "pending" && (
                        <>
                        <Button size="sm" variant="outline" className="text-green-600 border-green-200" onClick={() => handleStatusChange(listing.id, "published")}>Approve</Button>
                        <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => handleStatusChange(listing.id, "rejected")}>Reject</Button>
                        </>
                    )}
                    {listing.status !== "pending" && (
                         <Button size="sm" variant="ghost" onClick={() => handleStatusChange(listing.id, "pending")}>Revert to Pending</Button>
                    )}
                </TableCell>
                <TableCell>
                    <Switch
                        checked={listing.verificationBadge}
                        onCheckedChange={(checked) => handleVerificationToggle(listing.id, checked)}
                    />
                </TableCell>
                <TableCell>
                     <Switch
                        checked={listing.official}
                        onCheckedChange={(checked) => handleOfficialToggle(listing.id, checked)}
                    />
                </TableCell>
                 <TableCell>
                     <Button size="icon" variant="ghost" asChild>
                         <Link href={`/mcp/${listing.slug}`} target="_blank"><Eye className="h-4 w-4" /></Link>
                     </Button>
                 </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
