import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

// export const dynamic = "force-dynamic" // disabling the caching feature -> dynamic route
// export const revalidate = 0; //
 
export default async function Home() {
  const snippets = await prisma.snippet.findMany();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-4">Code Snippets</h1>
          <p className="text-gray-600 text-lg">Organize and manage your code snippets beautifully</p>
          <div className="mt-8">
            <Link href="/snippet/new">
              <Button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
                Create New Snippet
              </Button>
            </Link>
          </div>
        </div>

        {/* Snippets Grid */}
        {snippets.length > 0 ? (
          <div className="grid gap-4 md:gap-6">
            {snippets.map((snippet) => (
              <Link 
                key={snippet.id} 
                href={`/snippet/${snippet.id}`}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-200 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 group-hover:text-gray-700 transition-colors">
                        {snippet.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Click to view and edit
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 group-hover:text-gray-600 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-sm">Ready</span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No snippets yet</h3>
            <p className="text-gray-500 mb-6">Create your first code snippet to get started</p>
            <Link href="/snippet/new">
              <Button variant="outline" className="bg-white hover:bg-gray-50">
                Create Your First Snippet
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
