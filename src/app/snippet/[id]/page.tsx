import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import React from "react";
import * as actions from "@/actions";
import { notFound } from "next/navigation";

type SnipppetDetailsProps = {
  params: Promise<{ id: string }>;
};

const SnippetDetailPage: React.FC<SnipppetDetailsProps> = async ({
  params,
}) => {
  const id = parseInt((await params).id);

  // await new Promise((r) => setTimeout(r, 2000));

  const snippet = await prisma.snippet.findUnique({
    where: {
      id,
    },
  });

  if (!snippet) notFound();

  const deleteSnippetActions = actions.deleteSnippet.bind(null, snippet.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors mb-6"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-light text-gray-900 mb-2">
            {snippet.title}
          </h1>
          <div className="h-px bg-gradient-to-r from-gray-200 to-transparent"></div>
        </div>

        {/* Code Block */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
          </div>
          <pre className="p-6 overflow-x-auto text-sm leading-relaxed">
            <code className="text-gray-800 font-mono">{snippet.code}</code>
          </pre>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href={`/snippet/${snippet.id}/edit`}>
            <Button
              variant="outline"
              className="bg-white hover:bg-gray-50 border-gray-200 text-gray-700"
            >
              Edit Snippet
            </Button>
          </Link>
          <form action={deleteSnippetActions}>
            <Button
              variant="ghost"
              type="submit"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Delete
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SnippetDetailPage;

export const generateStaticParams = async () => {
  const snippets = await prisma.snippet.findMany();

  return snippets.map((snippet) => {
    return { id: snippet.id.toString() };
  });
};
