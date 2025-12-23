import { getListingBySlug } from "@/app/actions/listings";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, ExternalLink, Terminal, BookOpen, Settings, AlertCircle, Github } from "lucide-react";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { trackEvent } from "@/app/actions/analytics";
import Link from "next/link";

export default async function MCPDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const mcp = await getListingBySlug(slug);

  if (!mcp) {
    notFound();
  }

  // Parse availableTools if it's a string (backwards compat) or use as object
  // Since we enforced structure in new submissions, we'll try to cast
  const tools = (mcp.availableTools as any) || [];

  return (
    <div className="container mx-auto px-4 py-10">
      <AnalyticsTracker mcpId={mcp.id} />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-4xl font-bold">{mcp.name}</h1>
            {mcp.verificationBadge && (
              <Badge variant="default" className="bg-blue-500 hover:bg-blue-600">
                <CheckCircle className="w-3 h-3 mr-1" /> Verified
              </Badge>
            )}
             {mcp.official && (
              <Badge variant="secondary">Official</Badge>
            )}
          </div>
          <p className="text-xl text-muted-foreground">{mcp.shortDescription}</p>
          <div className="flex gap-2 mt-4">
             {mcp.tags?.map((tag: string) => (
               <Badge key={tag} variant="outline">{tag}</Badge>
             ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 min-w-[200px]">
           {mcp.websiteUrl && (
             <Button size="lg" className="w-full" asChild>
                <Link href={mcp.websiteUrl} target="_blank" rel="noopener noreferrer">
                    Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
             </Button>
           )}
           {mcp.repoUrl && (
             <Button variant="outline" size="lg" className="w-full" asChild>
                <Link href={mcp.repoUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Repository
                </Link>
             </Button>
           )}
           {mcp.clientName && (
             <div className="text-sm text-muted-foreground text-center mt-2">
               Works with: <span className="font-semibold text-foreground">{mcp.clientName}</span>
             </div>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">

           <section>
             <h2 className="text-2xl font-semibold mb-4">Description</h2>
             <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
               {mcp.description}
             </div>
           </section>

           {mcp.useCase && (
             <section>
               <h2 className="text-2xl font-semibold mb-4">Use Case</h2>
               <Card>
                 <CardContent className="pt-6">
                   <p>{mcp.useCase}</p>
                 </CardContent>
               </Card>
             </section>
           )}

           {mcp.examplesTutorials && (
             <section>
               <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                 <BookOpen className="h-5 w-5" /> Examples & Tutorials
               </h2>
               <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap bg-muted/50 p-4 rounded-lg">
                 {mcp.examplesTutorials}
               </div>
             </section>
           )}

            {Array.isArray(tools) && tools.length > 0 && (
             <section>
               <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                 <Settings className="h-5 w-5" /> Available Tools
               </h2>
               <div className="space-y-4">
                 {tools.map((tool: any, idx: number) => (
                    <Card key={idx}>
                        <CardHeader className="py-3">
                            <CardTitle className="text-base font-bold">{tool.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="py-3 pt-0 text-sm text-muted-foreground">
                            {tool.details}
                        </CardContent>
                    </Card>
                 ))}
               </div>
             </section>
           )}

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="h-5 w-5" /> Installation
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mcp.prerequisites && (
                 <div className="mb-4">
                   <h4 className="font-semibold mb-1 text-sm">Prerequisites</h4>
                   <p className="text-sm text-muted-foreground">{mcp.prerequisites}</p>
                 </div>
              )}
              {mcp.installationGuide ? (
                <div className="bg-black text-white p-3 rounded text-sm font-mono overflow-x-auto">
                  {mcp.installationGuide}
                </div>
              ) : (
                <p className="text-muted-foreground">No installation guide provided.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Settings className="h-5 w-5" /> Integration
               </CardTitle>
            </CardHeader>
             <CardContent>
               {mcp.integrationGuide ? (
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{mcp.integrationGuide}</p>
               ) : (
                   <p className="text-muted-foreground">No integration details provided.</p>
               )}
             </CardContent>
          </Card>

           <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                <AlertCircle className="h-5 w-5" /> Important Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-2">
                Always verify the source code before installing any MCP server. This directory lists community submissions.
              </p>
              {mcp.importantNotes && (
                  <div className="mt-2 pt-2 border-t border-blue-200 dark:border-blue-800 text-sm font-medium">
                      {mcp.importantNotes}
                  </div>
              )}
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
