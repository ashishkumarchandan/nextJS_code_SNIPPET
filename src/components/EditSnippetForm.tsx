"use client";
import React, { useState } from "react";
import type { Snippet } from "@prisma/client";
import { Button } from "./ui/button";
import { saveSnippet } from "@/actions";
import CodeEditor from "./CodeEditor";

const EditSnippetForm = ({ snippet }: { snippet: Snippet }) => {
  const [code, setCode] = useState(snippet.code);

  const changeEvenHandler = (value: string = "") => {
    setCode(value);
  };

  const saveSnippetAction = saveSnippet.bind(null, snippet.id, code);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-light text-gray-900 mb-2">Edit Snippet</h1>
              <p className="text-gray-600">Editing: <span className="font-medium">{snippet.title}</span></p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="bg-white hover:bg-gray-50 border-gray-200"
                onClick={() => window.history.back()}
              >
                Cancel
              </Button>
              <form action={saveSnippetAction} className="inline">
                <Button 
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Save Changes
                </Button>
              </form>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-gray-200 to-transparent"></div>
        </div>

        {/* Code Editor */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-sm text-gray-600 font-mono">{snippet.title}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span>Ready to edit</span>
              </div>
            </div>
          </div>
          <div className="p-0">
            <CodeEditor
              value={code}
              onChange={changeEvenHandler}
              height="60vh"
              theme="vs-light"
              language="javascript"
            />
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Use <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+S</kbd> or click Save Changes to update your snippet
          </p>
        </div>
      </div>
    </div>
  );
};

export default EditSnippetForm;
