"use client";

import DatabaseWithRestApi from "@/components/ui/database-with-rest-api";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-b from-zinc-900 to-black">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Database REST API Component
        </h1>
        <p className="text-muted-foreground">
          An animated component showcasing data exchange via REST API
        </p>
      </div>

      <div className="p-4 rounded-xl bg-accent/20 w-full max-w-[550px]">
        <DatabaseWithRestApi />
      </div>

      <div className="mt-12 text-center max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">Component Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div className="p-4 rounded-lg bg-accent/10 border">
            <h3 className="font-semibold text-foreground mb-2">Customizable Props</h3>
            <p>Configure badge texts, button labels, title, and light colors</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border">
            <h3 className="font-semibold text-foreground mb-2">Smooth Animations</h3>
            <p>Motion animations with pulsing circles and animated light paths</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border">
            <h3 className="font-semibold text-foreground mb-2">REST API Methods</h3>
            <p>Visual representation of GET, POST, PUT, and DELETE operations</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border">
            <h3 className="font-semibold text-foreground mb-2">Responsive Design</h3>
            <p>Adapts beautifully to different screen sizes</p>
          </div>
        </div>
      </div>
    </main>
  );
}
