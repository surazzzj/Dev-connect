import { useRef, useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";

import { AppContext } from "../../context/AppContext";
import ComposerTextarea from "./ComposerTextarea";
import ComposerToolbar from "./ComposerToolbar";
import ComposerImagePreview from "./composer/ComposerImagePreview";
import ComposerCharacterCounter from "./ComposerCharacterCounter";
import ComposerPostButton from "./ComposerPostButton";
import StackSelector from "./stack/StackSelector";
import technologies from "../../data/technologies";
import ComposerMentions from "../feed/ComposerMentions";
import ComposerHashtags from "../feed/ComposerHashtags";
import ComposerCodeEditor from "../feed/ComposerCodeEditor";
import ComposerLinkModal from "./ComposerLinkModal";
import ComposerLinkPreview from "./ComposerLinkPreview";

export default function FeedComposer({ onCreatePost }) {
  const MAX_CHARACTERS = 2000;
  const { suggestedDevelopers, createPost } = useContext(AppContext);

  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const [mentionUsers, setMentionUsers] = useState([]);
  const [showMentions, setShowMentions] = useState(false);

  const [showHashtags, setShowHashtags] = useState(false);
  const [hashtagSuggestions, setHashtagSuggestions] = useState([]);

  const [showCodeEditor, setShowCodeEditor] = useState(false);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("Java");

  const [showLinkModal, setShowLinkModal] = useState(false);
  const [attachedLink, setAttachedLink] = useState("");

  const [selectedStacks, setSelectedStacks] = useState([]);
  const [posting, setPosting] = useState(false);

  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (selectedImage?.preview) {
      URL.revokeObjectURL(selectedImage.preview);
    }
    setSelectedImage({
      file,
      preview: URL.createObjectURL(file),
    });
  };

  const removeImage = () => {
    if (selectedImage?.preview) {
      URL.revokeObjectURL(selectedImage.preview);
    }
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleEmojiSelect = (emoji) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    setContent(content.slice(0, start) + emoji + content.slice(end));
    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + emoji.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  };

  const handlePost = async () => {
    const hasContent =
      content.trim() || selectedImage || code.trim() || attachedLink;
    if (!hasContent || posting) return;

    setPosting(true);
    try {
      const submitFn = onCreatePost || createPost;
      await submitFn({
        caption: content.trim(),
        file: selectedImage?.file || null,
        code: code.trim(),
        language,
        link: attachedLink.trim(),
        tags: selectedStacks,
      });

      setContent("");
      setSelectedStacks([]);
      setCode("");
      setAttachedLink("");
      setShowCodeEditor(false);
      setShowLinkModal(false);
      setLanguage("Java");
      setMentionUsers([]);
      setHashtagSuggestions([]);
      setShowMentions(false);
      setShowHashtags(false);
      removeImage();
      textareaRef.current?.focus();
    } catch {
      // Error toast already shown by AppContext
    } finally {
      setPosting(false);
    }
  };

  const handleContentChange = (value) => {
    setContent(value);

    const mentionMatch = value.match(/@(\w*)$/);
    if (!mentionMatch) {
      setShowMentions(false);
    } else {
      const keyword = mentionMatch[1].toLowerCase();
      const filtered = (suggestedDevelopers || [])
        .filter(
          (u) =>
            (u.username || "").toLowerCase().includes(keyword) ||
            (u.fullName || "").toLowerCase().includes(keyword)
        )
        .map((u) => ({
          ...u,
          name: u.fullName,
          avatar: u.profileImage,
        }));
      setMentionUsers(filtered);
      setShowMentions(filtered.length > 0);
    }

    const hashtagMatch = value.match(/#(\w*)$/);
    if (!hashtagMatch) {
      setShowHashtags(false);
    } else {
      const keyword = hashtagMatch[1].toLowerCase();
      const filtered = Object.keys(technologies).filter((tech) =>
        tech.toLowerCase().includes(keyword)
      );
      setHashtagSuggestions(filtered);
      setShowHashtags(filtered.length > 0);
    }
  };

  const handleMentionSelect = (user) => {
    setContent(content.replace(/@(\w*)$/, `@${user.username} `));
    setShowMentions(false);
    textareaRef.current?.focus();
  };

  const handleHashtagSelect = (tag) => {
    setContent(content.replace(/#(\w*)$/, `#${tag.replace(/\s+/g, "")} `));
    setShowHashtags(false);
    textareaRef.current?.focus();
  };

  useEffect(() => {
    return () => {
      if (selectedImage?.preview) {
        URL.revokeObjectURL(selectedImage.preview);
      }
    };
  }, [selectedImage]);

  const canPost =
    Boolean(content.trim() || selectedImage || code.trim() || attachedLink) &&
    !posting;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-white/[0.08] bg-[#0F1522] p-5 sm:p-6"
    >
      <div className="relative">
        <ComposerTextarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
        />

        <ComposerMentions
          users={mentionUsers}
          visible={showMentions}
          onSelect={handleMentionSelect}
        />

        <ComposerHashtags
          tags={hashtagSuggestions}
          visible={showHashtags}
          onSelect={handleHashtagSelect}
        />
      </div>

      <ComposerCodeEditor
        open={showCodeEditor}
        language={language}
        code={code}
        setLanguage={setLanguage}
        setCode={setCode}
      />

      <ComposerImagePreview image={selectedImage} onRemove={removeImage} />

      <ComposerLinkPreview
        link={attachedLink}
        onRemove={() => setAttachedLink("")}
      />

      <StackSelector
        selected={selectedStacks}
        setSelected={setSelectedStacks}
      />

      <div className="mt-5 flex items-center justify-between">
        <ComposerCharacterCounter
          current={content.length}
          max={MAX_CHARACTERS}
        />

        <ComposerPostButton disabled={!canPost} loading={posting} onClick={handlePost} />
      </div>

      <ComposerLinkModal
        open={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        onAttach={setAttachedLink}
      />

      <ComposerToolbar
        fileInputRef={fileInputRef}
        onImageSelect={handleImageSelect}
        onEmojiSelect={handleEmojiSelect}
        onCodeClick={() => setShowCodeEditor((prev) => !prev)}
        onLinkClick={() => setShowLinkModal(true)}
      />
    </motion.div>
  );
}
