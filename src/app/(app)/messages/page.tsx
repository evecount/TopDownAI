
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { conversations, messages, users } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { useState, useMemo, useEffect } from 'react';
import type { Conversation, Message, User } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SendHorizonal, Search } from 'lucide-react';

export default function MessagesPage() {
  const { user: currentUser } = useAuth();
  
  // Filter conversations that are relevant to the current user role
  const userConversations = useMemo(() => {
    if (currentUser.role === 'client') {
        // Clients (John) see their specific convo threads
        return conversations.filter(c => c.id.startsWith('convo-john-'));
    }
    // Admins (Eve) see their specific threads
    return conversations.filter(c => c.id.startsWith('convo-eve-'));
  }, [currentUser]);

  const [selectedConvo, setSelectedConvo] = useState<Conversation | null>(null);

  // Set default selected convo when userConversations change
  useEffect(() => {
    if (userConversations.length > 0 && !selectedConvo) {
        setSelectedConvo(userConversations[0]);
    } else if (userConversations.length > 0 && selectedConvo) {
        // If user switched roles, make sure the selected convo is still in the new list
        const exists = userConversations.find(c => c.id === selectedConvo.id);
        if (!exists) setSelectedConvo(userConversations[0]);
    }
  }, [userConversations, selectedConvo]);

  const handleSelectConvo = (convo: Conversation) => {
    setSelectedConvo(convo);
  };

  const participant = users.find(u => u.id === (selectedConvo?.participantId));

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="flex items-start mb-6">
        <div>
            <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Secure Analyst Uplink Active</span>
            </div>
            <h1 className="text-4xl font-bold font-headline">Intelligence Sync</h1>
            <p className="text-muted-foreground mt-1">
                Direct tactical communication with your account lead and AI analysts.
            </p>
        </div>
      </div>

      <div className="h-full border-2 rounded-2xl flex overflow-hidden shadow-sm bg-background">
        <div className="w-1/3 border-r flex flex-col bg-muted/10">
          <ConversationList 
            conversations={userConversations}
            onSelectConvo={handleSelectConvo} 
            selectedConvoId={selectedConvo?.id} 
          />
        </div>
        <div className="w-2/3 flex flex-col bg-background">
          {participant && selectedConvo ? (
            <ChatWindow conversation={selectedConvo} participant={participant} currentUser={currentUser} />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 opacity-20">
                    <SendHorizonal className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg uppercase tracking-widest opacity-40">No Signal Selected</h3>
                <p className="text-sm mt-2 max-w-xs">Select a secure channel to review strategic data updates and R&D progress.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConversationList({ conversations, onSelectConvo, selectedConvoId }: { conversations: Conversation[]; onSelectConvo: (c: Conversation) => void; selectedConvoId?: string }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b bg-background">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search signals..." className="pl-9 h-10 text-xs font-bold uppercase tracking-widest" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col">
            {conversations.map((convo, index) => {
            const participant = users.find(u => u.id === convo.participantId);
            const participantImage = PlaceHolderImages.find(p => p.id === participant?.avatarId);
            return (
                <div key={convo.id}>
                <button
                    onClick={() => onSelectConvo(convo)}
                    className={cn(
                    'flex items-center gap-4 p-6 w-full text-left hover:bg-muted/50 transition-all group border-l-4 border-transparent',
                    selectedConvoId === convo.id && 'bg-background border-primary shadow-sm'
                    )}
                >
                    <div className="relative">
                        <Avatar className="h-12 w-12 border-2 border-background group-hover:border-primary/20 transition-all">
                            <AvatarImage src={participantImage?.imageUrl} data-ai-hint={participantImage?.imageHint}/>
                            <AvatarFallback>{participant?.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
                    </div>
                    <div className="flex-1 truncate">
                        <div className="flex justify-between items-baseline mb-0.5">
                            <p className="font-bold text-sm uppercase tracking-tight text-foreground">{participant?.name}</p>
                            <span className="text-[10px] font-mono text-muted-foreground uppercase">Live</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate italic">"{convo.lastMessageContent}"</p>
                    </div>
                    {convo.unreadCount > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">
                        {convo.unreadCount}
                    </div>
                    )}
                </button>
                {index < conversations.length - 1 && <Separator />}
                </div>
            );
            })}
        </div>
      </ScrollArea>
    </div>
  );
}

function ChatWindow({ conversation, participant, currentUser }: { conversation: Conversation; participant: User; currentUser: User; }) {
    const chatMessages = useMemo(() => {
        return messages.filter(m => 
            (m.senderId === currentUser.id && m.receiverId === participant.id) ||
            (m.senderId === participant.id && m.receiverId === currentUser.id)
        ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    }, [currentUser.id, participant.id]);

    const participantImage = PlaceHolderImages.find(p => p.id === participant.avatarId);
    const currentUserImage = PlaceHolderImages.find(p => p.id === currentUser.avatarId);

  return (
    <>
      <div className="p-6 border-b flex items-center justify-between bg-muted/5">
         <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10 border-2">
                <AvatarImage src={participantImage?.imageUrl} data-ai-hint={participantImage?.imageHint}/>
                <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <h3 className="text-lg font-bold font-headline leading-none">{participant.name}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary mt-1">
                    {participant.role === 'admin' ? (participant.name.includes('AI') ? 'Autonomous Intelligence' : 'Senior Analyst') : 'Enterprise Partner'}
                </p>
            </div>
         </div>
         <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-[10px] font-bold uppercase tracking-widest h-8 px-4 border-2">
                Export Transcript
            </Button>
         </div>
      </div>
      <ScrollArea className="flex-1 p-8 bg-muted/5">
        <div className="space-y-8">
            {chatMessages.length > 0 ? chatMessages.map(message => (
                <div key={message.id} className={cn("flex items-start gap-3", message.senderId === currentUser.id ? "flex-row-reverse" : "flex-row")}>
                    <Avatar className="w-8 h-8 shrink-0 border mt-1">
                        <AvatarImage src={message.senderId === currentUser.id ? currentUserImage?.imageUrl : participantImage?.imageUrl} />
                        <AvatarFallback>{message.senderId === currentUser.id ? currentUser.name.charAt(0) : participant.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className={cn(
                        "flex flex-col max-w-[80%]",
                        message.senderId === currentUser.id ? "items-end" : "items-start"
                    )}>
                        <div className={cn(
                            "rounded-2xl px-5 py-3 text-sm leading-relaxed border shadow-sm",
                            message.senderId === currentUser.id 
                                ? "bg-primary text-primary-foreground border-primary/20 rounded-tr-none" 
                                : "bg-background text-foreground border-muted rounded-tl-none"
                        )}>
                            <p className={cn(message.senderId === currentUser.id ? "" : "text-muted-foreground font-medium")}>{message.content}</p>
                        </div>
                        <span className="text-[9px] font-mono mt-1.5 opacity-40 uppercase font-bold tracking-tighter">
                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Received
                        </span>
                    </div>
                </div>
            )) : (
                <div className="flex flex-col items-center justify-center h-full opacity-30 pt-20">
                    <p className="text-xs font-bold uppercase tracking-widest">Awaiting First Uplink</p>
                </div>
            )}
        </div>
      </ScrollArea>
      <div className="p-6 border-t bg-background">
        <div className="flex gap-3">
            <div className="relative flex-1">
                <Input placeholder="Compose tactical response..." className="h-14 pr-14 text-sm font-medium border-2 focus-visible:ring-primary/20 rounded-xl" />
                <Button size="icon" variant="ghost" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 hover:bg-primary/10 hover:text-primary rounded-lg transition-all">
                    <SendHorizonal className="w-6 h-6"/>
                </Button>
            </div>
        </div>
        <div className="mt-3 flex items-center gap-4 px-2">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-primary" /> End-to-End Encryption Enabled
            </span>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-primary" /> SOC2 Compliant Relay
            </span>
        </div>
      </div>
    </>
  );
}
