import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const FollowContext = createContext();

export function FollowProvider({ children }) {
  const [following, setFollowing] = useState(() => {
    const saved = localStorage.getItem(
      "devconnect-following"
    );

    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "devconnect-following",
      JSON.stringify(following)
    );
  }, [following]);

  function isFollowing(username) {
    return following.includes(username);
  }

  function toggleFollow(username) {
    setFollowing((prev) =>
      prev.includes(username)
        ? prev.filter((u) => u !== username)
        : [...prev, username]
    );
  }

  return (
    <FollowContext.Provider
      value={{
        following,
        isFollowing,
        toggleFollow,
      }}
    >
      {children}
    </FollowContext.Provider>
  );
}

export function useFollow() {
  return useContext(FollowContext);
}