"use client";

import { Header } from "@/components/header";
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import { FileText, Bot, Sparkles } from "lucide-react";

// Mock Data
const chats = [
  {
    id: "CHAT-4821",
    customer: "Sarah Jenkins",
    sentiment: "Negative",
    status: "Resolved",
    date: "2026-03-15",
    transcript: "Customer: I've been charged twice for my subscription this month, this is ridiculous!\nAgent: I apologize for the inconvenience Sarah. Let me check your billing history.\nCustomer: Please do, I need that refunded immediately.\nAgent: I found the error. A manual refund of $29.99 has been issued.",
    summary: "Customer was incorrectly charged twice for their monthly subscription. Agent identified the error and successfully issued a manual refund."
  },
  {
    id: "CHAT-4822",
    customer: "Michael Chen",
    sentiment: "Positive",
    status: "Closed",
    date: "2026-03-15",
    transcript: "Customer: Hey, how do I upgrade to the Enterprise tier?\nAgent: Hello Michael! I can help you with that. You can upgrade directly from your 'Organization Settings' page.\nCustomer: Found it! Super easy, thanks for the quick help.\nAgent: My pleasure! Have a wonderful day.",
    summary: "Customer requested assistance upgrading to Enterprise tier. Agent directed them to Organization Settings. Customer successfully upgraded."
  },
  {
    id: "CHAT-4823",
    customer: "Elena Rodriguez",
    sentiment: "Neutral",
    status: "Pending",
    date: "2026-03-14",
    transcript: "Customer: Can I export my analytics to CSV?\nAgent: Hi Elena. Currently, we only support PDF exports, but CSV is on our roadmap for Q3.\nCustomer: Oh, okay. Let me know when it's available.",
    summary: "Customer asked about CSV exports. Agent informed that only PDF is currently available but CSV is planned for Q3."
  },
  {
    id: "CHAT-4824",
    customer: "David Smith",
    sentiment: "Negative",
    status: "Escalated",
    date: "2026-03-14",
    transcript: "Customer: The API keeps throwing a 500 error every time I hit the /users endpoint.\nAgent: I'm sorry you are experiencing this. Let me check the server logs.\nCustomer: It's been happening for 3 hours, our production app is down.\nAgent: I am escalating this to our Level 2 engineering team immediately.",
    summary: "Customer's production app is experiencing 500 errors on the /users API endpoint for 3 hours. Issue escalated to Level 2 engineering."
  },
];

export default function ChatAnalysis() {
  const [selectedChat, setSelectedChat] = useState(chats[0]);

  return (
    <>
      <div className="hidden md:block">
        <Header title="Chat Analysis" />
      </div>
      <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8 space-y-6 bg-gradient-to-b from-background to-background/50">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Chat Analysis</h2>
          <p className="text-muted-foreground text-xs md:text-sm">Review recent agent interactions and Gemini AI sentiments.</p>
        </div>

        <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md shadow-lg overflow-x-auto">
          <Table className="min-w-[600px] md:min-w-full">
            <TableHeader className="bg-muted/30">
              <TableRow className="border-border">
                <TableHead className="w-[120px] text-foreground font-medium">Chat ID</TableHead>
                <TableHead className="text-foreground font-medium">Customer Name</TableHead>
                <TableHead className="text-foreground font-medium">AI Sentiment</TableHead>
                <TableHead className="hidden md:table-cell text-foreground font-medium">Status</TableHead>
                <TableHead className="hidden lg:table-cell text-foreground font-medium">Date</TableHead>
                <TableHead className="text-right text-foreground font-medium">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chats.map((chat) => (
                <TableRow key={chat.id} className="border-border hover:bg-muted/20">
                  <TableCell className="font-medium text-emerald-400">{chat.id}</TableCell>
                  <TableCell>{chat.customer}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline"
                      className={
                        chat.sentiment === "Positive" ? "bg-[oklch(0.3_0.1_150)] text-[oklch(0.8_0.15_150)] border-[oklch(0.3_0.1_150)]" :
                        chat.sentiment === "Negative" ? "bg-[oklch(0.3_0.1_25)] text-[oklch(0.7_0.2_25)] border-[oklch(0.3_0.1_25)]" : 
                        "bg-[oklch(0.3_0.05_250)] text-[oklch(0.8_0.05_250)] border-[oklch(0.3_0.05_250)]"
                      }
                    >
                      {chat.sentiment}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="secondary" className="bg-secondary/40">
                      {chat.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">{chat.date}</TableCell>
                  <TableCell className="text-right">
                    <Sheet>
                      <SheetTrigger 
                        render={
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setSelectedChat(chat)}
                            className="hover:bg-primary/20 hover:text-primary transition-colors"
                          />
                        }
                      >
                        View Details
                      </SheetTrigger>
                      <SheetContent side="bottom" className="w-full sm:w-[540px] md:side-right border-t-border md:border-t-0 md:border-l-border bg-card/95 backdrop-blur-xl sm:max-w-xl max-h-[90vh] md:max-h-full overflow-y-auto rounded-t-2xl md:rounded-t-none">
                        <SheetHeader className="pb-6 border-b border-border">
                          <SheetTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            Session Details
                            <Badge variant="outline" className="ml-2 bg-background">{selectedChat.id}</Badge>
                          </SheetTitle>
                          <SheetDescription>
                            Interaction with {selectedChat.customer} on {selectedChat.date}
                          </SheetDescription>
                        </SheetHeader>
                        
                        <div className="py-6 space-y-8">
                          {/* AI Summary Section */}
                          <div className="relative rounded-xl border border-primary/20 bg-primary/5 p-5 shadow-inner">
                            <div className="absolute -top-3 left-4 bg-card px-2 flex items-center gap-1.5 rounded-full border border-primary/20 shadow-sm text-xs font-bold uppercase tracking-wider text-primary">
                              <Sparkles className="h-3 w-3" />
                              Gemini Summary
                            </div>
                            <p className="text-sm font-medium leading-relaxed mt-2 text-foreground/90">
                              {selectedChat.summary}
                            </p>
                            <div className="mt-4 flex items-center gap-2">
                              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Detected Sentiment:</span>
                              <Badge 
                                variant="outline"
                                className={
                                  selectedChat.sentiment === "Positive" ? "bg-[oklch(0.3_0.1_150)] text-[oklch(0.8_0.15_150)] border-[oklch(0.3_0.1_150)] shadow-[0_0_10px_oklch(0.7_0.2_150/0.2)]" :
                                  selectedChat.sentiment === "Negative" ? "bg-[oklch(0.3_0.1_25)] text-[oklch(0.7_0.2_25)] border-[oklch(0.3_0.1_25)] shadow-[0_0_10px_oklch(0.7_0.2_25/0.2)]" : 
                                  "bg-[oklch(0.3_0.05_250)] text-[oklch(0.8_0.05_250)] border-[oklch(0.3_0.05_250)]"
                                }
                              >
                                {selectedChat.sentiment}
                              </Badge>
                            </div>
                          </div>

                          {/* Transcript Section */}
                          <div className="space-y-3">
                            <h4 className="text-sm font-semibold tracking-wide flex items-center gap-2 text-foreground/90 uppercase">
                              <Bot className="h-4 w-4 text-emerald-500" />
                              Raw Transcript
                            </h4>
                            <div className="rounded-xl border border-border bg-background/50 p-4 shadow-inner max-h-[400px] overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed font-mono">
                              {selectedChat.transcript.split('\n').map((line, i) => {
                                const isAgent = line.startsWith('Agent:');
                                return (
                                  <div key={i} className={`mb-3 last:mb-0 ${isAgent ? 'text-emerald-400/90' : 'text-muted-foreground'}`}>
                                    <span className={`font-bold ${isAgent ? 'text-primary' : 'text-foreground'}`}>
                                      {isAgent ? 'Agent: ' : 'Customer: '}
                                    </span>
                                    {line.replace('Agent: ', '').replace('Customer: ', '')}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </SheetContent>
                    </Sheet>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </>
  );
}
