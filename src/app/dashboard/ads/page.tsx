'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createAd, getUserAds } from "@/app/actions/common";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  title: z.string().min(2),
  content: z.string().url("Must be a valid image URL"),
  link: z.string().url("Must be a valid destination URL"),
  type: z.enum(["banner", "sidebar"]),
  duration: z.string(), // converting to int later
});

export default function DashboardAdsPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ads, setAds] = useState<any[]>([]);

  useEffect(() => {
    getUserAds().then(setAds);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
      link: "",
      type: "sidebar",
      duration: "7",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const result = await createAd({
        ...values,
        duration: parseInt(values.duration),
    });
    setIsSubmitting(false);

    if (result.success) {
      toast.success("Ad submitted! Proceed to payment.");
      // In a real flow, we'd redirect to Checkout with the Ad ID as reference
      // router.push(`/api/checkout?priceId=ad_${values.type}&adId=${result.id}`);
      getUserAds().then(setAds); // Refresh list
    } else {
      toast.error(result.error || "Something went wrong");
    }
  }

  return (
    <div className="p-6 space-y-10">
      <div>
        <h1 className="text-3xl font-bold mb-6">Manage Ads</h1>

        <div className="border rounded-md mb-8">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Duration</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {ads.map((ad) => (
                <TableRow key={ad.id}>
                    <TableCell className="font-medium">{ad.title}</TableCell>
                    <TableCell>{ad.type}</TableCell>
                    <TableCell>
                    <Badge variant={ad.status === "active" ? "default" : "outline"}>
                        {ad.status}
                    </Badge>
                    </TableCell>
                    <TableCell>{ad.duration} days</TableCell>
                </TableRow>
                ))}
                {ads.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                    No ads created yet.
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
            </Table>
        </div>
      </div>

      <div className="max-w-xl">
        <h2 className="text-2xl font-bold mb-4">Create New Ad</h2>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Campaign Title</FormLabel>
                    <FormControl>
                    <Input placeholder="Winter Sale" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Ad Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="sidebar">Sidebar ($99/week)</SelectItem>
                        <SelectItem value="banner">Top Banner ($199/week)</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Image URL</FormLabel>
                    <FormControl>
                    <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="link"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Target URL</FormLabel>
                    <FormControl>
                    <Input placeholder="https://your-product.com" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

             <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Duration</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="7">7 Days</SelectItem>
                        <SelectItem value="14">14 Days</SelectItem>
                        <SelectItem value="30">30 Days</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />

            <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create & Pay
            </Button>
            </form>
        </Form>
      </div>
    </div>
  );
}
