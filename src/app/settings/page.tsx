"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Bot, Save, Globe, Paintbrush, MessageSquare, AlertCircle } from "lucide-react";

export default function Settings() {
  return (
    <>
      <div className="hidden md:block">
        <Header title="Settings" />
      </div>
      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8 space-y-8 bg-gradient-to-b from-background to-background/50">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Workspace Settings</h2>
          <p className="text-muted-foreground text-xs md:text-sm">Manage your AI configurations, styling, and third-party integrations.</p>
        </div>

        <Tabs defaultValue="ai" className="w-full max-w-4xl space-y-6">
          <div className="overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
            <TabsList className="bg-card border border-border inline-flex min-w-max">
              <TabsTrigger value="ai" className="gap-2"><Bot className="h-4 w-4"/> AI Configuration</TabsTrigger>
              <TabsTrigger value="general" className="gap-2"><Globe className="h-4 w-4"/> General</TabsTrigger>
              <TabsTrigger value="integrations" className="gap-2"><MessageSquare className="h-4 w-4"/> Integrations</TabsTrigger>
            </TabsList>
          </div>

          {/* AI Settings Tab */}
          <TabsContent value="ai">
            <Card className="rounded-xl border-border bg-card/80 backdrop-blur-md shadow-lg">
              <CardHeader>
                <CardTitle>Gemini AI Preferences</CardTitle>
                <CardDescription>Configure how the AI agent analyzes chat transcripts.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="api-key">Gemini API Key</Label>
                  <Input 
                    id="api-key" 
                    type="password" 
                    placeholder="AIzaSyB..."
                    defaultValue="your_mock_api_key_hidden"
                    className="bg-background focus:ring-primary/20"
                  />
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> Get your API key from Google AI Studio.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="model">Model Type</Label>
                  <select 
                    id="model"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                    defaultValue="gemini-1.5-pro"
                  >
                    <option value="gemini-1.5-pro">Gemini 1.5 Pro (Best Analysis)</option>
                    <option value="gemini-1.5-flash">Gemini 1.5 Flash (Fastest)</option>
                  </select>
                </div>

                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="strictness">Sentiment Strictness</Label>
                    <span className="text-xs font-mono bg-primary/20 text-emerald-400 px-2 rounded-sm border border-primary/30">75%</span>
                  </div>
                  <Slider 
                    id="strictness"
                    defaultValue={[75]}
                    max={100}
                    step={1}
                    className="py-4"
                  />
                  <p className="text-xs text-muted-foreground">Higher strictness causes the AI to flag marginally neutral transcripts as negative to guarantee agent review.</p>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/20 border-t border-border rounded-b-xl py-4 flex flex-col sm:flex-row justify-end gap-3">
                <Button className="w-full sm:w-auto gap-2 shadow-primary/20 shadow-md">
                  <Save className="h-4 w-4" /> Save AI Configuration
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* General Settings Tab */}
          <TabsContent value="general">
            <Card className="rounded-xl border-border bg-card/80 backdrop-blur-md shadow-lg">
              <CardHeader>
                <CardTitle>Workspace Profile</CardTitle>
                <CardDescription>Update your general dashboard preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="workspace">Workspace Name</Label>
                  <Input 
                    id="workspace" 
                    defaultValue="NovaTech Support HQ"
                    className="bg-background focus:ring-primary/20"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timezone">Default Timezone</Label>
                  <select 
                    id="timezone"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                    defaultValue="America/New_York"
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="UTC">Coordinated Universal Time (UTC)</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-border/50">
                  <div className="space-y-0.5">
                    <Label className="flex items-center gap-2"><Paintbrush className="h-4 w-4 text-emerald-500" /> Emerald Dark Theme</Label>
                    <p className="text-sm text-muted-foreground">Force visual style across all agent portals.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
              <CardFooter className="bg-muted/20 border-t border-border rounded-b-xl py-4 flex flex-col sm:flex-row justify-end gap-3">
                <Button className="w-full sm:w-auto gap-2 shadow-primary/20 shadow-md">
                  <Save className="h-4 w-4" /> Save Profile
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Integrations Tab */}
          <TabsContent value="integrations">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "Slack", status: "Connected", description: "Route escalated tickets directly to Slack channels.", active: true },
                { name: "Zendesk", status: "Not Connected", description: "Sync transcript summaries to Zendesk tickets.", active: false },
                { name: "WhatsApp", status: "Not Connected", description: "Monitor WhatsApp Business API support channels.", active: false },
              ].map((integration) => (
                <Card key={integration.name} className={`rounded-xl border ${integration.active ? 'border-primary/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'border-border'} bg-card/60 backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-lg`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex justify-between items-center text-lg">
                      {integration.name}
                      <Switch checked={integration.active} disabled={!integration.active} />
                    </CardTitle>
                    <CardDescription className={integration.active ? 'text-primary uppercase text-xs font-bold tracking-wider' : 'text-xs uppercase tracking-wider'}>
                      {integration.status}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {integration.description}
                    </p>
                  </CardContent>
                  <CardFooter className="pt-2">
                    <Button variant={integration.active ? "outline" : "default"} className="w-full">
                      {integration.active ? "Configure" : "Connect"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
