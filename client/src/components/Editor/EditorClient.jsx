import React, { Suspense, lazy } from "react";

const Editor = lazy(() => import("../Editor/Editor")); // adjust path

const EditorClient = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Editor />
    </Suspense>
  );
};

export default EditorClient;