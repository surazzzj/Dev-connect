import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import FeedComposer from "../../components/feed/FeedComposer";
import { AppContext } from "../../context/AppContext";

export default function CreatePost() {
  const { createPost } = useContext(AppContext);
  const navigate = useNavigate();

  const handleCreate = async (payload) => {
    await createPost(payload);
    navigate("/feed");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Create Post
        </h1>
        <p className="mt-2 text-sm text-white/60">
          Share an update, code snippet, project link, or image with the developer community.
        </p>
      </div>
      <FeedComposer onCreatePost={handleCreate} />
    </div>
  );
}
