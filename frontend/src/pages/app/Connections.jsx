import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  UserPlus,
  Send,
  Check,
  X,
  UserMinus,
  MapPin,
  Search,
  MessageSquare,
} from "lucide-react";
import toast from "react-hot-toast";

import { connectionService, userService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import Avatar from "../../components/ui/Avatar";

const TABS = [
  { id: "connections", label: "My Connections", icon: Users },
  { id: "incoming", label: "Requests", icon: UserPlus },
  { id: "sent", label: "Sent", icon: Send },
  { id: "discover", label: "Discover", icon: Search },
];

export default function Connections() {
  const [activeTab, setActiveTab] = useState("connections");
  const [connections, setConnections] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [sent, setSent] = useState([]);
  const [discover, setDiscover] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [connRes, inRes, sentRes, suggRes] = await Promise.all([
        connectionService.getMyConnections(),
        connectionService.getIncoming(),
        connectionService.getSent(),
        userService.getSuggestions(24),
      ]);
      setConnections(Array.isArray(connRes) ? connRes : []);
      setIncoming(Array.isArray(inRes) ? inRes : []);
      setSent(Array.isArray(sentRes) ? sentRes : []);
      setDiscover(Array.isArray(suggRes) ? suggRes : []);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load connections"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleAccept = async (connId) => {
    setBusyId(connId);
    try {
      await connectionService.accept(connId);
      toast.success("Connection accepted!");
      await loadAll();
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not accept request"));
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (connId) => {
    setBusyId(connId);
    try {
      await connectionService.reject(connId);
      toast("Connection request declined");
      await loadAll();
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not decline request"));
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (connId, label = "Connection removed") => {
    setBusyId(connId);
    try {
      await connectionService.remove(connId);
      toast(label);
      await loadAll();
    } catch (err) {
      toast.error(getErrorMessage(err, "Action failed"));
    } finally {
      setBusyId(null);
    }
  };

  const handleSendRequest = async (userId) => {
    setBusyId(`send-${userId}`);
    try {
      await connectionService.sendRequest(userId);
      toast.success("Connection request sent!");
      await loadAll();
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not send request"));
    } finally {
      setBusyId(null);
    }
  };

  const badgeCount = (tabId) => {
    if (tabId === "connections") return connections.length;
    if (tabId === "incoming") return incoming.length;
    if (tabId === "sent") return sent.length;
    return null;
  };

  const renderUserInfo = (user) => (
    <Link
      to={`/profile/${user.username || user.id}`}
      className="flex min-w-0 flex-1 items-center gap-4"
    >
      <Avatar src={user.profileImage} name={user.fullName} size="lg" />
      <div className="min-w-0">
        <h3 className="truncate text-base font-semibold text-white transition hover:text-fuchsia-300">
          {user.fullName}
        </h3>
        <p className="truncate text-xs text-cyan-400">
          {user.role || "Software Developer"}
        </p>
        {user.location && (
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-white/45">
            <MapPin size={12} /> {user.location}
          </p>
        )}
        {user.skills?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {user.skills.slice(0, 3).map((s) => (
              <span
                key={s}
                className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-white/65"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl sm:p-8">
        <h1 className="text-3xl font-black text-white sm:text-4xl">Connections</h1>
        <p className="mt-2 text-sm text-white/60">
          Manage your developer network, pending invitations, and new connections.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            const count = badgeCount(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white shadow-lg shadow-fuchsia-500/20"
                    : "border border-white/10 bg-white/5 text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tab.label}
                {count != null && count > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-fuchsia-500/20 text-fuchsia-300"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-3xl border border-white/10 bg-white/[0.04]" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {activeTab === "connections" &&
            (connections.length === 0 ? (
              <EmptyState
                title="No connections yet"
                subtitle="Discover developers and send a connection request to start building your network."
                actionLabel="Discover Developers"
                onAction={() => setActiveTab("discover")}
              />
            ) : (
              connections.map((conn) => (
                <motion.div
                  key={conn.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-3xl sm:flex-row sm:items-center sm:justify-between"
                >
                  {renderUserInfo(conn.user)}
                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      to={`/messages?user=${conn.user.id}`}
                      className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                    >
                      <MessageSquare size={13} /> Message
                    </Link>
                    <Link
                      to={`/profile/${conn.user.username || conn.user.id}`}
                      className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
                    >
                      Profile
                    </Link>
                    <button
                      disabled={busyId === conn.id}
                      onClick={() => handleRemove(conn.id, "Connection removed")}
                      className="flex items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-50"
                    >
                      <UserMinus size={14} /> Remove
                    </button>
                  </div>
                </motion.div>
              ))
            ))}

          {activeTab === "incoming" &&
            (incoming.length === 0 ? (
              <EmptyState
                title="No pending requests"
                subtitle="When other developers want to connect with you, their requests will appear here."
              />
            ) : (
              incoming.map((conn) => (
                <motion.div
                  key={conn.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 rounded-3xl border border-fuchsia-500/20 bg-fuchsia-500/[0.05] p-5 backdrop-blur-3xl sm:flex-row sm:items-center sm:justify-between"
                >
                  {renderUserInfo(conn.user)}
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      disabled={busyId === conn.id}
                      onClick={() => handleAccept(conn.id)}
                      className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                    >
                      <Check size={14} /> Accept
                    </button>
                    <button
                      disabled={busyId === conn.id}
                      onClick={() => handleReject(conn.id)}
                      className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 transition hover:bg-white/10 disabled:opacity-50"
                    >
                      <X size={14} /> Decline
                    </button>
                  </div>
                </motion.div>
              ))
            ))}

          {activeTab === "sent" &&
            (sent.length === 0 ? (
              <EmptyState
                title="No sent requests"
                subtitle="Requests you send to other developers will appear here until accepted."
                actionLabel="Browse Developers"
                onAction={() => setActiveTab("discover")}
              />
            ) : (
              sent.map((conn) => (
                <motion.div
                  key={conn.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-3xl sm:flex-row sm:items-center sm:justify-between"
                >
                  {renderUserInfo(conn.user)}
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-xl bg-white/5 px-3 py-2 text-xs text-white/55">
                      Pending
                    </span>
                    <button
                      disabled={busyId === conn.id}
                      onClick={() => handleRemove(conn.id, "Request cancelled")}
                      className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              ))
            ))}

          {activeTab === "discover" &&
            (discover.length === 0 ? (
              <EmptyState
                title="No developers found"
                subtitle="Check back later as more developers join DevConnect."
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {discover.map((dev) => {
                  const status = dev.connectionStatus || "NONE";
                  return (
                    <motion.div
                      key={dev.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-3xl"
                    >
                      {renderUserInfo(dev)}
                      <div className="flex items-center justify-end gap-2 border-t border-white/5 pt-3">
                        {status === "CONNECTED" ? (
                          <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300">
                            <Check size={14} /> Connected
                          </span>
                        ) : status === "PENDING_SENT" ? (
                          <button
                            disabled={busyId === dev.connectionId}
                            onClick={() =>
                              handleRemove(dev.connectionId, "Request cancelled")
                            }
                            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/70 hover:bg-white/10"
                          >
                            Pending • Cancel
                          </button>
                        ) : status === "PENDING_RECEIVED" ? (
                          <>
                            <button
                              disabled={busyId === dev.connectionId}
                              onClick={() => handleAccept(dev.connectionId)}
                              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-400"
                            >
                              Accept
                            </button>
                            <button
                              disabled={busyId === dev.connectionId}
                              onClick={() => handleReject(dev.connectionId)}
                              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70 hover:bg-white/10"
                            >
                              Decline
                            </button>
                          </>
                        ) : (
                          <button
                            disabled={busyId === `send-${dev.id}`}
                            onClick={() => handleSendRequest(dev.id)}
                            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                          >
                            <UserPlus size={14} /> Connect
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-14 text-center backdrop-blur-3xl">
      <Users size={42} className="mx-auto text-white/20" />
      <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-white/55">{subtitle}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
