import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useContext, useEffect } from "react";
import toast from "react-hot-toast";

import { AppContext } from "../../context/AppContext";

import NotificationSection from "./NotificationSection";
import NotificationToggle from "./NotificationToggle";
import NotificationFooter from "./NotificationFooter";

export default function NotificationSettingsDrawer({
    open,
    onClose,
}) {
    const {
        notificationSettings,
        setNotificationSettings,
    } = useContext(AppContext);

    useEffect(() => {
        if (!open) return;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    if (!notificationSettings) return null;

    const toggle = (key) => {
        setNotificationSettings((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const handleSave = () => {
        localStorage.setItem(
            "devconnect-notification-settings",
            JSON.stringify(notificationSettings)
        );

        toast.success(
            "Notification preferences updated."
        );

        onClose();
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Overlay */}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="
              fixed
              inset-0
              z-50
              bg-black/60
              backdrop-blur-sm
            "
                    />

                    {/* Drawer */}

                    <motion.div
                        initial={{ x: 420 }}
                        animate={{ x: 0 }}
                        exit={{ x: 420 }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 28,
                        }}
                        className="
              fixed
              right-0
              top-0
              z-[60]
              flex
              h-screen
              w-full
              max-w-lg
              flex-col
              overflow-y-auto
              border-l
              border-white/10
              bg-[#0B1020]
              p-8
              backdrop-blur-3xl
            "
                    >
                        {/* Header */}

                        <div className="flex items-center justify-between">

                            <div>

                                <h2 className="text-2xl font-bold text-white">
                                    Notification Settings
                                </h2>

                                <p className="mt-2 text-white/50">
                                    Control what notifications you receive.
                                </p>

                            </div>

                            <button
                                onClick={onClose}
                                className="
                  rounded-xl
                  p-2
                  text-white/60
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
                            >
                                <X size={22} />
                            </button>

                        </div>

                        {/* Sections */}

                        <div className="mt-10 space-y-10">

                            <NotificationSection title="Activity">

                                <NotificationToggle
                                    label="Likes"
                                    description="Notify when someone likes your post."
                                    checked={notificationSettings.likes}
                                    onChange={() => toggle("likes")}
                                />

                                <NotificationToggle
                                    label="Comments"
                                    description="Notify when someone comments."
                                    checked={notificationSettings.comments}
                                    onChange={() => toggle("comments")}
                                />

                                <NotificationToggle
                                    label="Mentions"
                                    description="Notify when you're mentioned."
                                    checked={notificationSettings.mentions}
                                    onChange={() => toggle("mentions")}
                                />

                                <NotificationToggle
                                    label="New Followers"
                                    description="Notify when someone follows you."
                                    checked={notificationSettings.follows}
                                    onChange={() => toggle("follows")}
                                />

                                <NotificationToggle
                                    label="Repository Stars"
                                    description="Notify when someone stars your project."
                                    checked={notificationSettings.stars}
                                    onChange={() => toggle("stars")}
                                />

                            </NotificationSection>

                            <NotificationSection title="Platform">

                                <NotificationToggle
                                    label="System Updates"
                                    description="Receive announcements and maintenance updates."
                                    checked={notificationSettings.system}
                                    onChange={() => toggle("system")}
                                />

                            </NotificationSection>

                            <NotificationSection title="Delivery">

                                <NotificationToggle
                                    label="Push Notifications"
                                    description="Allow browser notifications."
                                    checked={notificationSettings.push}
                                    onChange={() => toggle("push")}
                                />

                                <NotificationToggle
                                    label="Email Notifications"
                                    description="Receive weekly email summaries."
                                    checked={notificationSettings.email}
                                    onChange={() => toggle("email")}
                                />

                            </NotificationSection>

                        </div>

                        {/* Footer */}

                        <NotificationFooter
                            onSave={handleSave}
                        />

                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}