import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getListings } from "@/app/actions/listings";
import { Star, CheckCircle, ArrowRight } from "lucide-react";
import { getCategories as getCats } from "@/app/actions/common";

async function Hero() {
  return (
    <section className="py-20 text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
        Discover the Best <span className="text-primary">MCP Servers</span>
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
        The ultimate directory for Model Context Protocol servers. Find, integrate, and build powerful AI workflows.
      </p>
      <div className="flex justify-center gap-4">
        <Button asChild size="lg">
          <Link href="/submit">Submit MCP</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="/promote">Promote Listing</Link>
        </Button>
      </div>
    </section>
  );
}

async function CategoriesList() {
  const categories = await getCats();

  return (
    <section className="py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Categories</h2>
        <Link href="/categories" className="text-primary hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/category/${cat.slug}`}>
            <Card className="hover:bg-muted/50 transition-colors h-full flex items-center justify-center p-4 text-center">
              <span className="font-semibold">{cat.name}</span>
            </Card>
          </Link>
        ))}
        {categories.length === 0 && (
           <p className="text-muted-foreground col-span-full">No categories yet.</p>
        )}
      </div>
    </section>
  );
}

async function LatestMCPs() {
  const listings = await getListings(1, 8); // Page 1, 8 items

  return (
    <section className="py-12">
       <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Latest MCP Servers</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
           <p className="text-muted-foreground col-span-full">No listings yet.</p>
        )}
      </div>
    </section>
  );
}

async function MCPOfTheWeek() {
    // Placeholder logic for "MCP of the Week"
    // Ideally this queries a specific flag or calculates based on views from the last 7 days.
    // For now, just taking the first featured one.
    const listings = await getListings(1, 1);
    const mcp = listings[0];

    if (!mcp) return null;

    return (
        <section className="py-12 bg-muted/30 rounded-lg p-8 my-8">
            <div className="flex items-center gap-2 mb-4 text-yellow-500">
                <Star className="fill-current" />
                <h2 className="text-2xl font-bold text-foreground">MCP of the Week</h2>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-2">{mcp.name}</h3>
                    <p className="text-lg text-muted-foreground mb-4">{mcp.description}</p>
                    <Button size="lg" asChild>
                        <Link href={`/mcp/${mcp.slug}`}>Check it out <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
                 {/* Placeholder for an image/logo if we had one */}
                <div className="w-full md:w-1/3 aspect-video bg-muted rounded-md flex items-center justify-center">
                    <span className="text-muted-foreground">Featured Image</span>
                </div>
            </div>
        </section>
    )
}

export default function Home() {
  return (
    <div className="container mx-auto px-4">
      <Hero />
      <MCPOfTheWeek />
      <CategoriesList />
      <LatestMCPs />
    </div>
  );
}
