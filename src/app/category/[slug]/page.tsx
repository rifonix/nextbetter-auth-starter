import { getListings, getTopListings } from "@/app/actions/listings";
import { getCategories } from "@/app/actions/common";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find(c => c.slug === slug);

  if (!category) {
    notFound();
  }

  const listings = await getListings(1, 50, category.id);
  const topListings = await getTopListings(10, category.id);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">{category.name} MCP Servers</h1>
        <p className="text-xl text-muted-foreground">{category.description || `Explore the best ${category.name} tools.`}</p>
      </div>

      {/* Top 10 Section */}
      {topListings.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Top 10 in {category.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
             {topListings.map((mcp, index) => (
                <Card key={mcp.id} className="relative overflow-hidden border-primary/20">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-2 py-1 text-xs font-bold rounded-bl">
                        #{index + 1}
                    </div>
                    <CardHeader className="p-4">
                        <CardTitle className="text-base truncate">{mcp.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 text-sm text-muted-foreground line-clamp-3">
                        {mcp.shortDescription}
                    </CardContent>
                     <CardFooter className="p-4 pt-0">
                         <Button asChild size="sm" variant="outline" className="w-full">
                            <Link href={`/mcp/${mcp.slug}`}>View</Link>
                         </Button>
                    </CardFooter>
                </Card>
             ))}
          </div>
        </section>
      )}

      {/* All Listings */}
      <section>
        <h2 className="text-2xl font-bold mb-6">All Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {listings.map((mcp) => (
            <Card key={mcp.id} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg truncate">{mcp.name}</CardTitle>
                  {mcp.verificationBadge && <CheckCircle className="h-4 w-4 text-blue-500" />}
                </div>
                <CardDescription className="line-clamp-2">{mcp.shortDescription || mcp.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {mcp.tags?.slice(0, 3).map((tag: string) => (
                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant="ghost">
                  <Link href={`/mcp/${mcp.slug}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
           {listings.length === 0 && (
             <p className="text-muted-foreground">No listings found in this category.</p>
           )}
        </div>
      </section>
    </div>
  );
}
