# Portfolio Website API Contracts

## Overview
This document outlines the API contracts for the Arslan Ataýev portfolio website, including data models, endpoints, and integration points between frontend and backend.

## Current Mock Data (to be replaced with backend)

### 1. Personal Information
- **Location**: `/app/frontend/src/data/mock.js` - `personalInfo`
- **Purpose**: Basic profile information
- **Fields**: name, title, subtitle, email, phone, location, credits

### 2. About Information
- **Location**: `/app/frontend/src/data/mock.js` - `aboutInfo`
- **Purpose**: Detailed about section with skills and experience
- **Fields**: description, skills[], experience[]

### 3. Projects/Portfolio
- **Location**: `/app/frontend/src/data/mock.js` - `projects`
- **Purpose**: Project showcase with filtering
- **Fields**: id, title, description, category, image, technologies[], year, details

### 4. Services
- **Location**: `/app/frontend/src/data/mock.js` - `services`
- **Purpose**: Service offerings
- **Fields**: title, description, icon

### 5. Testimonials
- **Location**: `/app/frontend/src/data/mock.js` - `testimonials`
- **Purpose**: Client testimonials with rotation
- **Fields**: id, name, position, company, content, image

## Required Backend APIs

### 1. GET /api/profile
```json
{
  "name": "string",
  "title": "string", 
  "subtitle": "string",
  "email": "string",
  "phone": "string",
  "location": "string",
  "credits": "string"
}
```

### 2. GET /api/about
```json
{
  "description": "string",
  "skills": [
    {
      "name": "string",
      "level": "number (0-100)"
    }
  ],
  "experience": [
    {
      "title": "string",
      "company": "string", 
      "period": "string",
      "description": "string"
    }
  ]
}
```

### 3. GET /api/projects
Query Parameters: `?category=string` (optional filter)
```json
[
  {
    "id": "number",
    "title": "string",
    "description": "string",
    "category": "string",
    "image": "string (URL)",
    "technologies": ["string"],
    "year": "string",
    "details": "string"
  }
]
```

### 4. GET /api/services
```json
[
  {
    "title": "string",
    "description": "string", 
    "icon": "string"
  }
]
```

### 5. GET /api/testimonials
```json
[
  {
    "id": "number",
    "name": "string",
    "position": "string",
    "company": "string", 
    "content": "string",
    "image": "string (URL)"
  }
]
```

### 6. POST /api/contact
Request Body:
```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "subject": "string (optional)",
  "message": "string (required)"
}
```

Response:
```json
{
  "success": true,
  "message": "Habar üstünlikli ugradyldy",
  "id": "string"
}
```

## Database Models

### Contact Messages
```javascript
{
  _id: ObjectId,
  name: String,
  email: String, 
  subject: String,
  message: String,
  createdAt: Date,
  read: Boolean (default: false),
  replied: Boolean (default: false)
}
```

### Portfolio Items
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  image: String,
  technologies: [String],
  year: String,
  details: String,
  featured: Boolean (default: false),
  order: Number (for sorting),
  createdAt: Date,
  updatedAt: Date
}
```

### Profile Settings (single document)
```javascript
{
  _id: ObjectId,
  personalInfo: {
    name: String,
    title: String,
    subtitle: String, 
    email: String,
    phone: String,
    location: String,
    credits: String
  },
  about: {
    description: String,
    skills: [{
      name: String,
      level: Number
    }],
    experience: [{
      title: String,
      company: String,
      period: String,
      description: String
    }]
  },
  services: [{
    title: String,
    description: String,
    icon: String
  }],
  testimonials: [{
    name: String,
    position: String,
    company: String,
    content: String,
    image: String
  }],
  updatedAt: Date
}
```

## Frontend Integration Points

### 1. Data Fetching (Replace mock imports)
- Replace `import { personalInfo, aboutInfo, projects, services, testimonials } from '../data/mock'`
- Add API calls using axios in useEffect hooks
- Add loading states and error handling

### 2. Contact Form Integration
- **File**: `/app/frontend/src/components/Contact.jsx`
- **Function**: `handleSubmit` 
- Replace mock timeout with actual API call to `/api/contact`
- Handle success/error responses with toast notifications

### 3. Portfolio Filtering
- **File**: `/app/frontend/src/components/Portfolio.jsx`
- Add API call when filter changes
- Implement proper loading states during category filtering

### 4. Loading States
Add loading spinners/skeletons to:
- Hero section (while loading profile)
- About section (while loading about data)  
- Portfolio section (while loading projects)
- Services section (while loading services)
- Testimonials section (while loading testimonials)

### 5. Error Handling
Add error boundaries and fallback UI for:
- Network failures
- API errors
- Image loading failures
- Form submission errors

## Implementation Priority
1. **Phase 1**: Basic CRUD APIs for all data models
2. **Phase 2**: Contact form functionality with email notifications
3. **Phase 3**: Admin panel for content management (future enhancement)
4. **Phase 4**: Image upload for portfolio projects (future enhancement)

## Notes
- All text content should remain in Turkmen language
- Maintain the current professional/futuristic design aesthetic
- Ensure all animations and interactions continue working after API integration
- Add proper loading states to maintain smooth user experience
- Keep the current mock data as fallback in case of API failures