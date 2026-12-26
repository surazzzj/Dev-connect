import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { messageService, userService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { subscribeToTopic } from "../../services/websocket";

import ChatSidebar from "../../components/messages/ChatSidebar";
import ChatWindow from "../../components/messages/ChatWindow";
import EmptyConversation from "../../components/messages/EmptyConversation";
import NewChatModal from "../../components/messages/NewChatModal";

export default function Messages() {
  const { user: currentUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [directoryUsers, setDirectoryUsers] = useState([]);
  const [error, setError] = useState("");

  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;

  const loadConversations = useCallback(async (silent = false) => {
    if (!silent) setLoadingList(true);
    try {
      const list = await messageService.getConversations();
      setConversations(Array.isArray(list) ? list : []);
      setError("");
    } catch (err) {
      if (!silent) setError(getErrorMessage(err, "Failed to load conversations"));
    } finally {
      if (!silent) setLoadingList(false);
    }
  }, []);

  const loadMessages = useCallback(async (conversationId, silent = false) => {
    if (!conversationId) return;
    if (!silent) setLoadingMessages(true);
    try {
      const list = await messageService.getMessages(conversationId);
      setMessages(Array.isArray(list) ? list : []);
      setConversations((prev) =>
        prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c))
      );
    } catch (err) {
      if (!silent) toast.error(getErrorMessage(err, "Failed to load messages"));
    } finally {
      if (!silent) setLoadingMessages(false);
    }
  }, []);

  // Load initial conversations and directory users
  useEffect(() => {
    loadConversations();
    userService
      .getSuggestions(30)
      .then((list) => setDirectoryUsers(Array.isArray(list) ? list : []))
      .catch(() => {});
  }, [loadConversations]);

  // Handle ?user=<id> deep-link from Profile / Explore / Connections
  useEffect(() => {
    const targetUserId = searchParams.get("user");
    if (!targetUserId) return;

    let cancelled = false;
    (async () => {
      try {
        const conv = await messageService.getOrCreateConversation(Number(targetUserId));
        if (cancelled) return;
        setConversations((prev) => {
          const exists = prev.some((c) => c.id === conv.id);
          return exists ? prev : [conv, ...prev];
        });
        setSelectedId(conv.id);
        setShowMobileChat(true);
        setSearchParams({}, { replace: true });
      } catch (err) {
        if (!cancelled) {
          toast.error(getErrorMessage(err, "Could not open conversation"));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [searchParams, setSearchParams]);

  // Load messages when selected conversation changes
  useEffect(() => {
    if (!selectedId) {
      setMessages([]);
      return;
    }
    loadMessages(selectedId);
  }, [selectedId, loadMessages]);

  // Real-time WebSocket subscription for incoming messages for this user
  useEffect(() => {
    if (!currentUser?.id) return;
    const unsubscribe = subscribeToTopic(
      `/topic/users/${currentUser.id}/messages`,
      (incoming) => {
        if (!incoming?.id) return;
        if (incoming.conversationId === selectedIdRef.current) {
          setMessages((prev) =>
            prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming]
          );
          messageService.markRead(incoming.conversationId).catch(() => {});
        }
        loadConversations(true);
      }
    );
    return unsubscribe;
  }, [currentUser?.id, loadConversations]);

  // Reliable polling fallback every 4s for message synchronization
  useEffect(() => {
    const interval = setInterval(() => {
      loadConversations(true);
      if (selectedIdRef.current) {
        loadMessages(selectedIdRef.current, true);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [loadConversations, loadMessages]);

  const selectedConversation = useMemo(
    () => conversations.find((c) => c.id === selectedId) || null,
    [conversations, selectedId]
  );

  const filteredConversations = useMemo(() => {
    const kw = search.trim().toLowerCase();
    if (!kw) return conversations;
    return conversations.filter((c) => {
      const p = c.participant || {};
      return (
        (p.fullName || "").toLowerCase().includes(kw) ||
        (p.username || "").toLowerCase().includes(kw) ||
        (p.role || "").toLowerCase().includes(kw) ||
        (c.lastMessage || "").toLowerCase().includes(kw)
      );
    });
  }, [conversations, search]);

  const handleSelectConversation = (id) => {
    setSelectedId(id);
    setShowMobileChat(true);
  };

  const handleStartChatWithUser = async (targetUser) => {
    setNewChatOpen(false);
    try {
      const conv = await messageService.getOrCreateConversation(targetUser.id);
      setConversations((prev) => {
        const exists = prev.some((c) => c.id === conv.id);
        return exists ? prev : [conv, ...prev];
      });
      setSelectedId(conv.id);
      setShowMobileChat(true);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not start conversation"));
    }
  };

  const handleSendMessage = async ({ content, file }) => {
    if (!selectedConversation || sending) return false;
    setSending(true);
    try {
      let attachmentUrl = null;
      let attachmentType = null;
      if (file) {
        const uploaded = await messageService.uploadAttachment(file);
        attachmentUrl = uploaded.url;
        attachmentType = uploaded.type || "IMAGE";
      }

      const sent = await messageService.sendMessage({
        conversationId: selectedConversation.id,
        content,
        attachmentUrl,
        attachmentType,
      });

      setMessages((prev) =>
        prev.some((m) => m.id === sent.id) ? prev : [...prev, sent]
      );

      setConversations((prev) => {
        const updated = prev.map((c) =>
          c.id === selectedConversation.id
            ? {
                ...c,
                lastMessage: sent.content || "Sent an image",
                lastMessageSenderId: sent.senderId,
                lastMessageTime: sent.createdAt,
                updatedAt: sent.createdAt,
              }
            : c
        );
        return [...updated].sort(
          (a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
        );
      });
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to send message"));
      return false;
    } finally {
      setSending(false);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    try {
      await messageService.deleteMessage(messageId);
      setMessages((prev) => prev.filter((m) => m.id !== messageId));
      loadConversations(true);
      toast.success("Message deleted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not delete message"));
    }
  };

  const handleDeleteConversation = async (conversationId) => {
    try {
      await messageService.deleteConversation(conversationId);
      setConversations((prev) => prev.filter((c) => c.id !== conversationId));
      if (selectedId === conversationId) {
        setSelectedId(null);
        setMessages([]);
        setShowMobileChat(false);
      }
      toast.success("Conversation deleted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not delete conversation"));
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="grid h-[calc(100vh-8.5rem)] min-h-[540px] grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522] shadow-2xl shadow-black/30 lg:h-[calc(100vh-7.5rem)] lg:grid-cols-[330px_minmax(0,1fr)]">
        {/* Sidebar */}
        <div
          className={`h-full min-h-0 overflow-hidden ${
            showMobileChat ? "hidden lg:block" : "block"
          }`}
        >
          <ChatSidebar
            conversations={filteredConversations}
            search={search}
            setSearch={setSearch}
            selectedId={selectedId}
            loading={loadingList}
            error={error}
            currentUserId={currentUser?.id}
            onSelect={handleSelectConversation}
            onNewChat={() => setNewChatOpen(true)}
            onRetry={() => loadConversations()}
          />
        </div>

        {/* Conversation Area */}
        <div
          className={`h-full min-h-0 min-w-0 overflow-hidden ${
            showMobileChat ? "block" : "hidden lg:block"
          }`}
        >
          {selectedConversation ? (
            <ChatWindow
              conversation={selectedConversation}
              messages={messages}
              currentUserId={currentUser?.id}
              loading={loadingMessages}
              sending={sending}
              onSend={handleSendMessage}
              onDeleteMessage={handleDeleteMessage}
              onDeleteConversation={handleDeleteConversation}
              onViewProfile={(participant) =>
                navigate(`/profile/${participant.username || participant.id}`)
              }
              onBack={() => setShowMobileChat(false)}
            />
          ) : (
            <EmptyConversation onNewChat={() => setNewChatOpen(true)} />
          )}
        </div>
      </div>

      <NewChatModal
        open={newChatOpen}
        users={directoryUsers}
        onClose={() => setNewChatOpen(false)}
        onSelect={handleStartChatWithUser}
      />
    </div>
  );
}
