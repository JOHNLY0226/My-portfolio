# Project Organization Guide

## Folder Structure

### `/public/`
Static assets served directly by Next.js.

- **`images/`** - Personal images (portrait, profile photos)
  - `portrait.png` - Main hero portrait
  
- **`projects/`** - Project screenshots and thumbnails
  - Use lowercase with hyphens: `project-name.png`
  
- **`resume/`** - Resume files
  - `resume.pdf` - Main PDF resume
  - `resume-1.png` - First page preview
  - `resume-2.png` - Second page preview
  
- **`certificates/professional/`** - Professional certification images
  - Use lowercase with hyphens: `cert-name.png`
  - For professional certifications (largest cards, red border)
  
- **`certificates/courses/`** - Course completion certificates
  - Use lowercase with hyphens: `course-name.png`
  - For courses (medium cards, white border, 3 per row)
  
- **`certificates/events/`** - Event and seminar certificate images
  - Use lowercase with hyphens: `event-name.png`
  - For events (compact cards, gray border, 4 per row)

### `/components/`

#### `/components/layout/`
Persistent UI elements that appear across pages.

- **`Navbar.tsx`** - Top navigation bar with section links
- **`Contact.tsx`** - Contact section and footer

#### `/components/sections/`
Main content sections of the portfolio.

- **`HeroPoster.tsx`** - Hero section with portrait and intro
- **`SelectedProjects.tsx`** - Featured projects showcase
- **`Skills.tsx`** - Skills grouped by category
- **`Experience.tsx`** - Work and leadership timeline
- **`Certificates.tsx`** - Professional certifications and events
- **`Resume.tsx`** - Resume preview and viewer

#### `/components/ui/`
Reusable UI components.

- **`ElectricBorder.tsx`** - Animated border effect component
- **`electric-border.tsx`** ⚠️ DELETED (was duplicate)

### `/data/`
Content data separated from UI components.

- **`experience.ts`** - Work history and leadership roles
- **`achievements.ts`** - Certificates and events
- Future: `projects.ts`, `skills.ts`, `links.ts`

### `/app/`
Next.js App Router files (do not move).

- **`page.tsx`** - Main page that imports all sections
- **`layout.tsx`** - Root layout with fonts and metadata
- **`globals.css`** - Global styles and animations

---

## How to Add Content

### Adding a New Project

1. **Add the screenshot** to `/public/projects/`
   - Filename: `project-name.png` (lowercase, hyphens)
   
2. **Update the data** in `/data/projects.ts` (create if needed):
   ```typescript
   {
     id: "04",
     name: "Project Name",
     description: "Brief description",
     tech: "React, TypeScript",
     github: "https://github.com/username/repo",
     image: "/projects/project-name.png",
   }
   ```

3. The component will automatically display it.

### Adding a Professional Certification

1. **Add the certificate image** to `/public/certificates/professional/`
   - Filename: `cert-name.png` (lowercase, hyphens)
   
2. **Update** `/data/achievements.ts` in the `professionalCertifications` array:
   ```typescript
   {
     id: "cert-id",
     title: "Full Certificate Title",
     code: "CERT-CODE-123",
     organization: "Issuing Organization",
     date: "Month YYYY",
     image: "/certificates/professional/cert-name.png",
     group: "professional",
     tags: ["Tag1", "Tag2"],
     verifyLink: "https://verification-url.com",
   }
   ```

3. Cards display: 2 per row on desktop, 1 on mobile, red border, "Certified" badge

### Adding a Course

1. **Add the certificate image** to `/public/certificates/courses/`
   - Filename: `course-name.png` (lowercase, hyphens)
   
2. **Update** `/data/achievements.ts` in the `courses` array:
   ```typescript
   {
     id: "course-id",
     title: "Course Title",
     organization: "Provider Name",
     date: "Month YYYY", // or "" if unknown
     image: "/certificates/courses/course-name.png",
     group: "course",
     verifyLink: "https://verification-url.com", // optional
   }
   ```

3. Cards display: 3 per row on desktop, 1 on mobile, white border, "Course" badge

### Adding an Event or Seminar

1. **Add the certificate image** to `/public/certificates/events/`
   - Filename: `event-name.png` (lowercase, hyphens)
   
2. **Update** `/data/achievements.ts` in the `eventsAndSeminars` array:
   ```typescript
   {
     id: "event-id",
     title: "Event Name",
     organization: "Host Organization",
     date: "Month YYYY",
     image: "/certificates/events/event-name.png",
     group: "event",
     category: "Seminar", // or "Course", "Workshop", "Hackathon"
     tags: ["Topic1", "Topic2"],
   }
   ```

3. Cards display: 4 per row on desktop, 1 on mobile, gray border, "Event" badge
4. The Events section will automatically appear once you add entries.

### Updating Your Resume

1. **Replace files** in `/public/resume/`:
   - `resume.pdf` - New PDF version
   - `resume-1.png` - First page screenshot
   - `resume-2.png` - Second page screenshot
   
2. No code changes needed - paths are already set.

### Adding a New Experience Entry

**Work Experience:**

Edit `/data/experience.ts` → `workExperience` array:
```typescript
{
  title: "Job Title",
  organization: "Company Name",
  period: "Month YYYY - Present",
  location: "Remote/On-site/Hybrid",
  description: "What you do in first person.",
  tags: ["Skill1", "Skill2"],
}
```

**Leadership:**

Edit `/data/experience.ts` → `leadershipExperience` array:
```typescript
{
  title: "Position Title",
  organization: "Organization Name",
  period: "Month YYYY - Present",
  location: "On-site/Hybrid",
  description: "What you do.",
  tags: ["Area1", "Area2"],
}
```

For multiple roles in one organization, use the `roles` array:
```typescript
{
  title: "Organization Name",
  organization: "Organization Name",
  period: "Overall period",
  description: "",
  roles: [
    {
      title: "Role 1",
      period: "Period 1",
      description: "Description 1",
      tags: ["Tag1"],
    },
    {
      title: "Role 2",
      period: "Period 2",
      description: "Description 2",
      tags: ["Tag2"],
    },
  ],
}
```

---

## File Naming Conventions

### Public Assets
- **Use lowercase with hyphens**: `project-name.png`, `cert-name.png`
- **No spaces or special characters**
- **Be descriptive**: `aws-certification.png` not `cert1.png`

### Components
- **PascalCase**: `HeroPoster.tsx`, `ElectricBorder.tsx`
- **Descriptive names**: Component purpose should be clear

### Data Files
- **camelCase**: `experience.ts`, `achievements.ts`
- **Plural for collections**: `projects.ts` not `project.ts`

---

## Deleted Duplicate Files

The following files were removed during organization:

- ❌ `/components/ContactFooter.tsx` - Duplicate of `Contact.tsx`
- ❌ `/components/ui/electric-border.tsx` - Duplicate of `ElectricBorder.tsx`

**Active files kept:**
- ✅ `/components/layout/Contact.tsx` (imported in page.tsx)
- ✅ `/components/ui/ElectricBorder.tsx` (imported in HeroPoster.tsx)

---

## Build and Deploy

After making changes:

```bash
npm run build
```

This will:
1. Type-check all TypeScript
2. Compile the Next.js application
3. Generate static pages
4. Report any errors

If the build succeeds, the site is ready to deploy.
