import React from "react";
import Editor from "./components/Editor/Editor";
import { Button } from "./components/ui/button";
import BlogLisitng from "./components/blog/BlogLisitng";

const App = () => {
  const [activeTab, setActiveTab] = React.useState("editor");
  return (
    <div className=" w-full max-w-[1200px] mx-auto! my-0 p-2!">
      <div className="flex gap-4 mb-6 mx-auto">
        <Button
          onClick={() => setActiveTab("editor")}
          style={{
            marginTop: 20,
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          Editor
        </Button>
        <Button
          onClick={() => setActiveTab("listing")}
          style={{
            marginTop: 20,
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          Blog Listing
        </Button>
      </div>

      {activeTab === "editor" && <Editor />}
      {activeTab === "listing" && <BlogLisitng />}
    </div>
  );
};

export default App;
