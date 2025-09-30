# 36Technology Website

A professional business website for 36Technology, an IT services company in Bloomington, IL. Built with React and designed for easy content management and Docker deployment.

## Features

- **Responsive Design**: Modern, mobile-friendly interface
- **Easy Content Management**: Edit business info and services via JSON config file
- **Blog System**: Markdown-based blog with automatic post detection
- **Contact Form**: Integrated with Formspree for email notifications
- **Docker Ready**: Simple deployment with Docker and docker-compose

## Tech Stack

- **Frontend**: React 18
- **Routing**: React Router DOM
- **Blog**: Markdown with gray-matter and react-markdown
- **Styling**: Custom CSS with modern design
- **Deployment**: Docker with Nginx

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Docker and docker-compose (for deployment)

### Local Development

1. **Clone and Install**
   ```bash
   cd 36technology-website
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The site will open at http://localhost:3000

3. **Build for Production**
   ```bash
   npm run build
   ```

### Docker Deployment

1. **Build and Run with Docker Compose**
   ```bash
   docker-compose up -d
   ```
   The site will be available at http://localhost:3000

2. **Alternative: Docker Build & Run**
   ```bash
   docker build -t 36technology-website .
   docker run -d -p 3000:80 36technology-website
   ```

3. **Stop the Container**
   ```bash
   docker-compose down
   ```

## Content Management

### Editing Business Information

Edit `src/content/config.json` to update:
- Business name, contact info, location
- Services and service descriptions
- About page content
- Service options (managed services, project-based)

Example:
```json
{
  "business": {
    "name": "36Technology",
    "phone": "(309) 825-8257",
    "email": "kyle.rogers@gmail.com"
  }
}
```

### Adding Blog Posts

1. Create a new `.md` file in `public/blog/`
2. Add frontmatter at the top:
   ```markdown
   ---
   title: "Your Blog Post Title"
   date: "2025-09-29"
   author: "Kyle Rogers"
   excerpt: "A short description for the blog list page"
   ---

   # Your Blog Post Title

   Your content here...
   ```

3. Add your post to `public/blog/index.json`:
   ```json
   {
     "posts": [
       {
         "slug": "your-blog-post-title",
         "file": "your-blog-post-title.md"
       }
     ]
   }
   ```

4. The post will automatically appear on the blog page!

**Blog file naming**: Use lowercase with hyphens (e.g., `my-new-post.md`)

### Updating Services

Edit the `services` array in `src/content/config.json`:

```json
{
  "category": "Service Category Name",
  "icon": "icon-name",
  "items": [
    "Service Name - Description of the service"
  ]
}
```

## Contact Form Setup

The contact form uses Formspree for email delivery. To activate:

1. Sign up at https://formspree.io (free tier: 50 submissions/month)
2. Create a new form
3. Copy your form endpoint
4. Edit `src/pages/Contact.js` line 24:
   ```javascript
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```
   Replace `YOUR_FORM_ID` with your actual form ID

See `FORMSPREE_SETUP.md` for detailed instructions.

## Project Structure

```
36technology-website/
├── public/                 # Static files
│   └── blog/              # Blog posts (markdown files)
│       ├── index.json     # Blog post index
│       └── *.md           # Individual blog posts
├── src/
│   ├── components/        # Reusable components (Header, Footer)
│   ├── pages/            # Page components (Home, Services, About, etc.)
│   ├── content/          # Content files
│   │   └── config.json   # Business info and services
│   ├── utils/            # Utility functions (blog loader)
│   ├── App.js            # Main app component with routing
│   └── App.css           # Global styles
├── Dockerfile            # Docker build configuration
├── docker-compose.yml    # Docker compose configuration
└── README.md            # This file
```

## Customization

### Changing Colors

Edit CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #004494;
  --accent-color: #00a3e0;
}
```

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.js`:
   ```javascript
   <Route path="/new-page" element={<NewPage />} />
   ```
3. Add navigation link in `src/components/Header.js`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from create-react-app (irreversible)

## Deployment Options

### Option 1: Docker on Local Server
Use the provided Docker configuration (recommended for local deployment)

### Option 2: Static Hosting
Deploy the `build` folder to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Option 3: Traditional Web Server
Build the project and deploy the `build` folder to Apache/Nginx

## Maintenance

### Updating Content
- Business info: Edit `src/content/config.json`
- Blog posts: Add/edit `.md` files in `src/content/blog/`
- After changes, rebuild: `npm run build` and restart Docker container

### Updating Dependencies
```bash
npm update
npm audit fix
```

## Troubleshooting

### Blog posts not showing up
- Check frontmatter format (must include title, date, author, excerpt)
- Ensure file is in `src/content/blog/` directory
- File extension must be `.md`
- Rebuild the application

### Contact form not working
- Verify Formspree form ID is correct in `src/pages/Contact.js`
- Check browser console for errors
- Ensure you haven't exceeded Formspree's free tier limit (50/month)

### Docker container won't start
- Check if port 3000 is already in use
- View logs: `docker-compose logs`
- Rebuild: `docker-compose up --build`

## Support

For questions or support:
- Email: kyle.rogers@gmail.com
- Phone: (309) 825-8257

## License

© 2025 36Technology. All rights reserved.