import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PromotePage() {
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl font-bold">Promote Your MCP Server</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Get more visibility, clicks, and users for your MCP tool. Choose a plan that fits your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Verification Badge */}
        <Card>
          <CardHeader>
            <CardTitle>Verification Badge</CardTitle>
            <CardDescription>Build trust with users</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold">$29 <span className="text-sm font-normal text-muted-foreground">/ one-time</span></div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Blue checkmark on listing</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Priority in search results</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Trust signal for users</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full" asChild>
                <Link href="/api/checkout?priceId=verify_listing">Get Verified</Link>
            </Button>
          </CardFooter>
        </Card>

        {/* Featured Listing */}
        <Card className="border-primary shadow-lg relative">
           <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-bl">POPULAR</div>
          <CardHeader>
            <CardTitle>Featured Listing</CardTitle>
            <CardDescription>Maximize your exposure</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold">$49 <span className="text-sm font-normal text-muted-foreground">/ 7 days</span></div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Top of Homepage</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Top of Category pages</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Highlighted styling</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> 5x more views (avg)</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full" asChild>
                <Link href="/api/checkout?priceId=feature_listing">Feature Now</Link>
            </Button>
          </CardFooter>
        </Card>

        {/* Run Ads */}
        <Card>
          <CardHeader>
            <CardTitle>Run Ads</CardTitle>
            <CardDescription>Custom banners & placements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold">$99 <span className="text-sm font-normal text-muted-foreground">/ 7 days</span></div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Sidebar placements</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Competitor pages</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Custom banner design</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Detailed analytics</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline" asChild>
                <Link href="/dashboard/ads/new">Create Ad</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
