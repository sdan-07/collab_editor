import MonacoEditor from "@monaco-editor/react";

const App = () => {
  // const users = [
  //   { name: "Rajesh" },
  //   { name: "Raj" },
  //   { name: "emo" }
  // ]

  return (
    <main className="h-screen bg-gray-900 p-5">
      <div className="flex gap-4 h-full">
        {/* Users list */}
        <aside className="w-1/4 p-4 border-2 border-slate-500 rounded-lg overflow-hidden">
          <p className="text-[13px]"><span className="text-xs">🟢</span> Connected Users</p>
          {/* {users.map((user)=>(
            <div className="mt-6 cursor-pointer hover:bg-slate-700 px-3">
              <p className="text-sm">{user.name}</p>
            </div>
          ))} */}
        </aside>

        {/* Editor area */}
        <section className="w-full border-2 border-slate-500 rounded-lg overflow-hidden">
          <MonacoEditor
            height="100%"
            defaultLanguage="javascript"
            defaultValue=""
            options={{
              padding: { top: 16, bottom: 16 },
            }}
            theme="vs-dark"
          />
        </section>
      </div>
    </main>
  );
};

export default App;
