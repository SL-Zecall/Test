# Database with REST API Component

A beautiful, animated React component that visualizes database operations through a REST API interface.

## Features

- **Animated SVG paths** showing data flow from API endpoints to database
- **Customizable props** for badges, buttons, title, and colors
- **Smooth animations** using Framer Motion
- **Responsive design** with Tailwind CSS
- **TypeScript support** for type safety
- **shadcn/ui compatible** structure

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (motion)
- lucide-react (icons)

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the component demo.

## Component Usage

```tsx
import DatabaseWithRestApi from "@/components/ui/database-with-rest-api";

export default function Page() {
  return (
    <DatabaseWithRestApi
      circleText="API"
      badgeTexts={{
        first: "GET",
        second: "POST",
        third: "PUT",
        fourth: "DELETE"
      }}
      buttonTexts={{
        first: "MyApp",
        second: "production"
      }}
      title="Custom REST API Title"
      lightColor="#00A6F5"
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Additional CSS classes |
| `circleText` | `string` | "SVG" | Text in bottom circle |
| `badgeTexts` | `object` | GET/POST/PUT/DELETE | API method badges |
| `buttonTexts` | `object` | LegionDev/v2_updates | Bottom badge labels |
| `title` | `string` | "Data exchange..." | Top title text |
| `lightColor` | `string` | "#00A6F5" | Color of animated lights |

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles + animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Demo page
├── components/
│   ├── ui/
│   │   └── database-with-rest-api.tsx  # Main component
│   └── demo.tsx             # Example usage
├── lib/
│   └── utils.ts             # Utility functions (cn)
└── ...config files
```

## License

MIT
