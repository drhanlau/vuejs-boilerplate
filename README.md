# Nuxt Auth Boilerplate

A complete NuxtJS boilerplate with authentication featuring Google OAuth and email/password login, with group-based access control.

## Features

- **Multiple Authentication Methods**
  - Google OAuth login
  - Email/password registration and login
  - Secure session management with Supabase

- **Group-Based Access Control**
  - User groups (admin, member, guest)
  - Protected routes with middleware
  - Role-based content visibility

- **Modern Tech Stack**
  - Nuxt 3 with TypeScript
  - Vue 3 Composition API
  - Tailwind CSS for styling
  - Supabase for backend and authentication

- **Responsive Design**
  - Mobile-first approach
  - Beautiful UI components
  - Smooth transitions and animations

## Project Structure

```
.
├── assets/
│   └── css/
│       └── main.css              # Tailwind CSS and custom styles
├── composables/
│   └── useAuth.ts                # Authentication composable
├── layouts/
│   └── default.vue               # Default layout with navigation
├── middleware/
│   ├── auth.ts                   # Authentication middleware
│   └── group.ts                  # Group-based access middleware
├── pages/
│   ├── index.vue                 # Public home page
│   ├── login.vue                 # Login page
│   ├── signup.vue                # Registration page
│   ├── confirm.vue               # OAuth callback page
│   ├── unauthorized.vue          # Access denied page
│   └── dashboard/
│       ├── index.vue             # Main dashboard
│       ├── protected.vue         # Member/admin only page
│       └── admin.vue             # Admin only page
├── types/
│   └── auth.ts                   # TypeScript type definitions
├── supabase/
│   └── setup.sql                 # Database setup script
├── app.vue                       # Root component
├── nuxt.config.ts                # Nuxt configuration
└── tailwind.config.js            # Tailwind configuration
```

## Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier is sufficient)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install dependencies
npm install
```

### 2. Set Up Supabase

1. Create a new project at [https://supabase.com](https://supabase.com)

2. Go to **Project Settings** > **API** and copy:
   - Project URL
   - Anon/Public key

3. Create a `.env` file in the project root:

```bash
cp .env.example .env
```

4. Update the `.env` file with your Supabase credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key-here
```

### 3. Set Up Database

1. Go to the **SQL Editor** in your Supabase dashboard

2. Run the SQL script from `supabase/setup.sql` to create the necessary tables and triggers

### 4. Configure Google OAuth (Optional)

1. In Supabase dashboard, go to **Authentication** > **Providers**

2. Enable **Google** provider

3. Follow Supabase's instructions to set up Google OAuth:
   - Create a Google Cloud Project
   - Configure OAuth consent screen
   - Create OAuth 2.0 credentials
   - Add the redirect URI from Supabase

4. Add your Google Client ID and Secret to Supabase

### 5. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

### User Groups

The boilerplate includes three user groups:

- **guest**: Default for unauthenticated users
- **member**: Default for newly registered users
- **admin**: Full access to all features

### Protected Routes

Routes can be protected using middleware:

```vue
<script setup lang="ts">
// Require authentication
definePageMeta({
  middleware: 'auth'
})

// Require specific groups
definePageMeta({
  middleware: 'group',
  requiredGroups: ['admin', 'member']
})
</script>
```

### Checking User Groups

Use the `useAuth` composable to check user groups:

```vue
<script setup lang="ts">
const { hasGroup, user } = useAuth()

// Check if user has a specific group
const isAdmin = hasGroup('admin')

// Check if user has any of multiple groups
const hasAccess = hasGroup(['admin', 'member'])
</script>
```

### Updating User Groups

User groups can be updated in the Supabase dashboard:

1. Go to **Authentication** > **Users**
2. Click on a user
3. Edit the `raw_user_meta_data` field
4. Add or update the `group` property: `{"group": "admin"}`

Or programmatically using the composable:

```typescript
const { updateUserGroup } = useAuth()
await updateUserGroup(userId, 'admin')
```

## Pages

### Public Pages
- `/` - Home page (accessible to all)
- `/login` - Login page
- `/signup` - Registration page

### Protected Pages
- `/dashboard` - Main dashboard (requires authentication)
- `/dashboard/protected` - Members and admins only
- `/dashboard/admin` - Admins only

### Utility Pages
- `/confirm` - OAuth callback handler
- `/unauthorized` - Access denied page

## Customization

### Styling

The project uses Tailwind CSS. Custom styles and components are defined in:
- `assets/css/main.css` - Global styles and custom components
- `tailwind.config.js` - Tailwind configuration

### Authentication

The authentication logic is centralized in `composables/useAuth.ts`. You can extend it with additional methods or modify existing ones.

### Middleware

Custom middleware for route protection:
- `middleware/auth.ts` - Basic authentication check
- `middleware/group.ts` - Group-based access control

## Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel/Netlify

The application can be deployed to any platform that supports Nuxt 3:

1. Connect your Git repository
2. Set environment variables (SUPABASE_URL, SUPABASE_KEY)
3. Deploy!

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SUPABASE_URL` | Your Supabase project URL | Yes |
| `SUPABASE_KEY` | Your Supabase anon/public key | Yes |

## Security Considerations

1. **Never commit `.env` files** - They contain sensitive credentials
2. **Use Row Level Security (RLS)** - Enable RLS in Supabase for all tables
3. **Validate user groups server-side** - Don't rely solely on client-side checks
4. **Keep dependencies updated** - Regular security updates
5. **Use HTTPS in production** - Especially important for OAuth

## Troubleshooting

### Authentication not working
- Check that your Supabase credentials are correct in `.env`
- Verify the database setup script ran successfully
- Check browser console for errors

### Google OAuth not working
- Verify OAuth is enabled in Supabase dashboard
- Check redirect URIs match exactly
- Ensure Google Cloud Project is configured correctly

### User group not updating
- Clear browser cache and cookies
- Check user metadata in Supabase dashboard
- Sign out and sign back in

## Contributing

Feel free to submit issues or pull requests to improve this boilerplate!

## License

MIT License - feel free to use this boilerplate for your projects.

## Support

For issues related to:
- **Nuxt**: [Nuxt Documentation](https://nuxt.com)
- **Supabase**: [Supabase Documentation](https://supabase.com/docs)
- **This boilerplate**: Open an issue in this repository

## Acknowledgments

- Built with [Nuxt 3](https://nuxt.com)
- Authentication powered by [Supabase](https://supabase.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)
