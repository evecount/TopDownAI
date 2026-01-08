'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { conversations, messages, users } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { useState } from 'react';
import type { Conversation, Message, User } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SendHorizonal } from 'lucide-react';

export default function MessagesPage() {
  const [selectedConvo, setSelectedConvo] = useState<Conversation>(conversations[0]);
  const auth = useAuth();

  const handleSelectConvo = (convo: Conversation) => {
    setSelectedConvo(convo);
  };

  const participant = users.find(u => u.id === selectedConvo.participantId);

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="flex items-start mb-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Messages</h1>
          <p className="text-muted-foreground">
            Communicate directly with your account manager.
          </p>
        </div>
      </div>
      <div className="h-full border rounded-lg flex">
        <div className="w-1/3 border-r">
          <ConversationList onSelectConvo={handleSelectConvo} selectedConvoId={selectedConvo.id} />
        </div>
        <div className="w-2/3 flex flex-col">
          {participant ? (
            <ChatWindow conversation={selectedConvo} participant={participant} currentUser={auth.user} />
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Select a conversation to start chatting.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConversationList({ onSelectConvo, selectedConvoId }: { onSelectConvo: (c: Conversation) => void; selectedConvoId: string }) {
  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <h2 className="text-lg font-semibold font-headline mb-4">Conversations</h2>
      </div>
      <div className="flex flex-col">
        {conversations.map((convo, index) => {
          const participant = users.find(u => u.id === convo.participantId);
          const participantImage = PlaceHolderImages.find(p => p.id === participant?.avatarId);
          return (
            <div key={convo.id}>
              <button
                onClick={() => onSelectConvo(convo)}
                className={cn(
                  'flex items-center gap-4 p-4 w-full text-left hover:bg-muted/50 transition-colors',
                  selectedConvoId === convo.id && 'bg-muted'
                )}
              >
                <Avatar>
                  <AvatarImage src={participantImage?.imageUrl} data-ai-hint={participantImage?.imageHint}/>
                  <AvatarFallback>{participant?.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 truncate">
                  <p className="font-semibold">{participant?.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessageContent}</p>
                </div>
                {convo.unreadCount > 0 && (
                  <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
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
  );
}

function ChatWindow({ conversation, participant, currentUser }: { conversation: Conversation; participant: User; currentUser: User; }) {
    const chatMessages = messages.filter(m => 
        (m.senderId === currentUser.id && m.receiverId === participant.id) ||
        (m.senderId === participant.id && m.receiverId === currentUser.id)
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    const participantImage = PlaceHolderImages.find(p => p.id === participant.avatarId);
    const currentUserImage = PlaceHolderImages.find(p => p.id === currentUser.avatarId);

  return (
    <>
      <div className="p-4 border-b flex items-center gap-4">
         <Avatar>
            <AvatarImage src={participantImage?.imageUrl} data-ai-hint={participantImage?.imageHint}/>
            <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h3 className="text-lg font-semibold font-headline">{participant.name}</h3>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
            {chatMessages.map(message => (
                <div key={message.id} className={cn("flex items-end gap-2", message.senderId === currentUser.id ? "justify-end" : "justify-start")}>
                    {message.senderId !== currentUser.id && (
                        <Avatar className="w-8 h-8">
                             <AvatarImage src={participantImage?.imageUrl} data-ai-hint={participantImage?.imageHint}/>
                            <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                    <div className={cn("rounded-lg px-4 py-2 max-w-sm", message.senderId === currentUser.id ? "bg-primary text-primary-foreground" : "bg-muted")}>
                        <p>{message.content}</p>
                    </div>
                     {message.senderId === currentUser.id && (
                        <Avatar className="w-8 h-8">
                            <AvatarImage src={currentUserImage?.imageUrl} data-ai-hint={currentUserImage?.imageHint}/>
                            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
            ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <div className="relative">
            <Input placeholder="Type a message..." className="pr-12"/>
            <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                <SendHorizonal className="w-5 h-5"/>
            </Button>
        </div>
      </div>
    </>
  );
}
