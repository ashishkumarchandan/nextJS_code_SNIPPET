"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionState, useState } from "react";
import * as actions from "@/actions";
import CodeEditor from "@/components/CodeEditor";

const CreateSnippetPage = () => {
  const [code, setCode] = useState("");
  const [formStateData, xyz] = useActionState(actions.createSnippet, {
    message: "",
  });

  return (
    <form action={xyz}>
      <div>
        <Label>Title</Label>
        <Input type="text" name="title" id="title" />
      </div>
      <div>
        <Label>Code</Label>
        <CodeEditor
          value={code}
          onChange={setCode}
          height="40vh"
          theme="hc-light"
          language="javascript"
        />
        <input type="hidden" name="code" value={code} />
      </div>
      {formStateData.message && (
        <div className="p-2 bg-red-300 border-2 border-red-600 mt-2">
          {formStateData.message}
        </div>
      )}
      <Button type="submit" className="my-4">
        New
      </Button>
    </form>
  );
};

export default CreateSnippetPage;
