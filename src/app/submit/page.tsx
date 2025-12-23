'use client';

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createListing } from "@/app/actions/listings";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Trash, Plus } from "lucide-react";
import { toast } from "react-hot-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().min(10, "Description must be detailed"),
  shortDescription: z.string().max(100, "Short description is too long"),
  useCase: z.string(),
  tags: z.string(),
  examplesTutorials: z.string(),
  prerequisites: z.string(),
  installationGuide: z.string(),
  integrationGuide: z.string(),
  clientName: z.string(),
  websiteUrl: z.string().url("Must be a valid URL"),
  repoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  importantNotes: z.string().optional(),
  availableTools: z.array(z.object({
    name: z.string().min(1, "Tool name is required"),
    details: z.string().min(1, "Tool details are required")
  })).optional()
});

export default function SubmitMCPPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      shortDescription: "",
      useCase: "",
      tags: "",
      examplesTutorials: "",
      prerequisites: "",
      installationGuide: "",
      integrationGuide: "",
      clientName: "",
      websiteUrl: "",
      repoUrl: "",
      importantNotes: "",
      availableTools: [{ name: "", details: "" }]
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "availableTools",
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    const submissionData = {
        ...values,
        tags: values.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const result = await createListing(submissionData);
    setIsSubmitting(false);

    if (result.success) {
      toast.success("Listing submitted successfully! Pending approval.");
      router.push("/dashboard/listings");
    } else {
      toast.error(result.error || "Something went wrong");
    }
  }

  return (
    <div className="container mx-auto py-10 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">Submit MCP Server</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="My Cool MCP Server" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="shortDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tagline</FormLabel>
                  <FormControl>
                    <Input placeholder="Connects X to Y..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Detailed Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Full details..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
                control={form.control}
                name="websiteUrl"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Website URL</FormLabel>
                    <FormControl>
                    <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="repoUrl"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Repository URL (Optional)</FormLabel>
                    <FormControl>
                    <Input placeholder="https://github.com/..." {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
           </div>

           <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags (comma separated)</FormLabel>
                <FormControl>
                  <Input placeholder="ai, productivity, database" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <FormField
              control={form.control}
              name="useCase"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Use Case</FormLabel>
                  <FormControl>
                    <Textarea placeholder="How it helps..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Supported Client</FormLabel>
                  <FormControl>
                    <Input placeholder="Claude Desktop, VS Code..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Available Tools - Dynamic Fields */}
          <div className="space-y-4">
              <div className="flex items-center justify-between">
                  <FormLabel className="text-base">Available Tools</FormLabel>
                  <Button type="button" variant="outline" size="sm" onClick={() => append({ name: "", details: "" })}>
                      <Plus className="h-4 w-4 mr-2" /> Add Tool
                  </Button>
              </div>

              {fields.map((field, index) => (
                  <div key={field.id} className="flex gap-4 items-start border p-4 rounded-md bg-muted/20">
                      <div className="flex-1 space-y-4">
                          <FormField
                            control={form.control}
                            name={`availableTools.${index}.name`}
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Input placeholder="Tool Name" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <FormField
                            control={form.control}
                            name={`availableTools.${index}.details`}
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Textarea placeholder="Tool Details (params, etc.)" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                      </div>
                      <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                          <Trash className="h-4 w-4 text-destructive" />
                      </Button>
                  </div>
              ))}
          </div>

          <FormField
            control={form.control}
            name="installationGuide"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Installation Guide</FormLabel>
                <FormControl>
                  <Textarea placeholder="npm install ..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="examplesTutorials"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Examples & Tutorials</FormLabel>
                <FormControl>
                  <Textarea placeholder="Link to video or code snippet..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

           <FormField
            control={form.control}
            name="prerequisites"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prerequisites</FormLabel>
                <FormControl>
                  <Textarea placeholder="Node.js v18..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="integrationGuide"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Integration Details</FormLabel>
                <FormControl>
                  <Textarea placeholder="Add this to config..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="importantNotes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Important Notes</FormLabel>
                <FormControl>
                  <Textarea placeholder="Additional info..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Listing
          </Button>
        </form>
      </Form>
    </div>
  );
}
