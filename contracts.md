# TalentBridge Recruitment Agency - API Contracts

## Overview
This document outlines the API contracts for the TalentBridge recruitment agency website backend integration.

## Current Frontend Implementation
The frontend is currently implemented with **mock data** in `/app/frontend/src/mock/data.js`. All interactive elements work with browser-based state management only.

## Mock Data Structure
Currently using mock data for:
- Company information
- Services (Executive Search, Technical Recruitment, Contract Staffing, Permanent Placement)
- Job categories and listings
- Team members
- Client testimonials
- Statistics and metrics
- Recent placements
- Process steps

## Backend API Endpoints to Implement

### 1. Company Information
```
GET /api/company
Response: Company details, contact info, locations
```

### 2. Services Management
```
GET /api/services
Response: List of all recruitment services

GET /api/services/:id
Response: Detailed service information
```

### 3. Job Management
```
GET /api/jobs
Query params: category, location, type, search
Response: Paginated job listings

GET /api/jobs/:id
Response: Detailed job information

POST /api/jobs/apply
Body: { jobId, candidateInfo, resume }
Response: Application confirmation
```

### 4. Job Categories
```
GET /api/job-categories
Response: All job categories with opening counts
```

### 5. Contact Management
```
POST /api/contact
Body: { name, email, phone, company, inquiryType, message }
Response: Contact form submission confirmation
```

### 6. Team Information
```
GET /api/team
Response: Team member information
```

### 7. Testimonials
```
GET /api/testimonials
Response: Client testimonials and reviews
```

### 8. Statistics
```
GET /api/stats
Response: Company statistics and metrics
```

## Database Models Needed

### Company Model
- Basic company information
- Contact details
- Locations
- Founded date, team size

### Service Model
- Service title, description
- Features list
- Target industries
- Service type

### Job Model
- Title, description
- Company, location
- Salary range, job type
- Skills required
- Posted date, status
- Application count

### JobCategory Model
- Category name
- Opening count
- Associated roles

### Contact Model
- Form submissions
- Contact details
- Inquiry type
- Message content
- Submission timestamp

### Team Model
- Member name, position
- Bio, experience, education
- Photo URL (if needed)

### Testimonial Model
- Client name, position, company
- Testimonial content
- Rating
- Approval status

## Frontend Integration Points

### Pages requiring backend integration:
1. **Home Page** - Stats, testimonials, recent placements
2. **Services Page** - Service listings and details
3. **Apply Page** - Job listings, categories, application form
4. **About Page** - Team information, company stats
5. **Contact Page** - Contact form submission

### Mock Data Removal Plan:
1. Replace mock data imports with API calls
2. Add loading states and error handling
3. Implement proper state management
4. Add form validation and submission
5. Remove `/app/frontend/src/mock/data.js` file

## Authentication (Future Enhancement)
- Admin panel for managing jobs, testimonials
- Candidate profile management
- Employer dashboard

## File Upload Handling
- Resume upload for job applications
- Team member photos
- Company logos

## Search and Filtering
- Job search functionality
- Advanced filtering options
- Location-based search

## Email Integration (Future)
- Application confirmations
- Contact form notifications
- Job alerts

## Current Frontend Features Working:
✅ Navigation between all pages
✅ Responsive design
✅ Interactive elements (buttons, forms)
✅ Mock data display
✅ Professional styling following design guidelines

## Next Steps for Backend Development:
1. Set up MongoDB models
2. Create API endpoints
3. Integrate with frontend
4. Add form validation
5. Implement error handling
6. Remove mock data dependencies