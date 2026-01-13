import { Button } from "./ui/button";
import { Sparkles } from "lucide-react";
import { clearSession } from "../services/apiService";
import { toast } from "sonner";

export const NewConversationButton = () => {
  const handleNewConversation = () => {
    clearSession();
    toast.success("Started new conversation! Previous context cleared.");
    // Reload the page to reset the UI
    window.location.reload();
  };

  return (
    <Button
      onClick={handleNewConversation}
      variant="outline"
      className="gap-2"
    >
      <Sparkles className="h-4 w-4" />
      New Conversation
    </Button>
  );
};
