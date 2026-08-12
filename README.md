# nalab.dev

This project represents a simple yet elegant digital business card portfolio website. Built with Next.js 16 and modern Tailwind CSS, it provides visitors with a concise self-introduction.

## Features

- **Responsive Design** - Optimal viewing experience across all devices
- **Dark/Light Mode** - Display modes that adapt to user preferences or environment
- **Modern UI** - Beautiful interface powered by Tailwind CSS
- **Performance Optimized** - Fast loading leveraging Next.js capabilities

## Tech Stack

- [Next.js 16](https://nextjs.org/) - React framework
- [React 19](https://react.dev/) - UI library
- [Turborepo](https://turborepo.dev/) - Monorepo tooling
- [bun](https://bun.sh/) - Package manager & runtime
- [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide React](https://lucide.dev/) - Icon library
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme switching functionality

## Monorepo Structure

```text
apps/web                 Next.js application
packages/ui              Shared UI utilities (@workspace/ui)
packages/typescript-config
packages/eslint-config
```

## Development

```bash
# Clone the repository
git clone https://github.com/ainatsuptr/nalab.dev.git
cd nalab.dev

# Install dependencies
bun install

# Start development server
bun run dev
```

Open http://localhost:3000 in your browser to see the site.

## Customization

- **Profile Information**: Edit personal details in `apps/web/app/page.tsx`
- **Styling**: Modify theme colors and styles in `apps/web/app/globals.css`
- **Images**: Place profile images in the `apps/web/public/images/` directory

## Deployment

```bash
# Build
bun run build

# Start production server
bun run start
```

## License

Copyright (c) 2025 Natsuki Aikawa  
[MIT](https://opensource.org/licenses/mit-license.php)

---

nalab.dev - Your online presence made simple and elegant.
