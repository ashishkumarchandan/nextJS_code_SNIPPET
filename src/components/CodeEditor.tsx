"use client";
import dynamic from "next/dynamic";
import React, { useState, useEffect } from "react";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((mod) => ({ default: mod.Editor })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[40vh] bg-gray-100 rounded flex items-center justify-center">
        Loading editor...
      </div>
    ),
  }
);

interface CodeEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  height?: string;
  language?: string;
  theme?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  value = "",
  onChange,
  height = "40vh",
  language = "javascript",
  theme = "vs-dark",
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = (val: string | undefined) => {
    onChange?.(val || "");
  };

  if (!isMounted) {
    return (
      <div className="h-[40vh] bg-gray-100 rounded flex items-center justify-center">
        Loading editor...
      </div>
    );
  }

  return (
    <MonacoEditor
      height={height}
      theme={theme}
      defaultLanguage={language}
      value={value}
      onChange={handleChange}
    />
  );
};

export default CodeEditor;
