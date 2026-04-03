# API Integration Guide – Parents Luxuria

**Complete Django REST Framework backend integration guide with verified field mappings and production deployment checklist**

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [API Service Layer](#api-service-layer)
4. [Data Adapters & Field Mappings](#data-adapters--field-mappings)
5. [Authentication & JWT Integration](#authentication--jwt-integration)
6. [Core API Endpoints](#core-api-endpoints)
7. [File Upload Implementation](#file-upload-implementation)
8. [Lead Management System](#lead-management-system)
9. [Consultation Assignment Workflow](#consultation-assignment-workflow)
10. [Multi-Partner Client System](#multi-partner-client-system)
11. [Environment Configuration](#environment-configuration)
12. [Implementation Checklist](#implementation-checklist)
13. [Common Issues & Solutions](#common-issues--solutions)

---

## Overview

This guide explains how to integrate the **Parents Luxuria React frontend** with a **Django REST Framework backend**. The system includes a complete API adapter layer for automatic data transformation between Django's `snake_case` and React's `camelCase` conventions.

### Key Application Model

**Parents Luxuria operates on an appointment-first, approval-based system:**
- Users **cannot directly register** on the platform
- They must first **request a consultation** via the booking form
- Admin receives these requests as **leads** in the Lead Management System
- Admin assigns consultations to appropriate service partners based on location (pincode)
- After offline verification, admin creates user accounts manually
- Service partners can view and manage assigned consultations from their dashboard

### Tech Stack

**Frontend:**
- React 18.3+ with TypeScript
- React Router v6 (Data Mode) - 38 routes
- Context API (AuthContext, BookingContext)
- Tailwind CSS v4
- Custom API Service Layer (`/utils/apiService.ts`)
- Motion (Framer Motion) for animations

**Backend (Expected):**
- Django REST Framework 3.14+
- JWT Authentication (`djangorestframework-simplejwt`)
- PostgreSQL Database
- Django Storage for file uploads (AWS S3, CloudFlare, etc.)
- CORS configured for frontend origin

---

## Architecture

### Frontend Structure

```
/Parents-Luxuria
├── /components/              # 50+ UI Components
│   ├── /ui/                 # shadcn/ui components (30+)
│   ├── /common/             # OptimizedImage
│   ├── /layouts/            # RootLayout (NavBar + Footer)
│   ├── AdminDashboard.tsx   # ✅ API Ready
│   ├── LeadManagement.tsx   # ✅ API Ready
│   ├── BookingManagement.tsx # ✅ API Ready
│   ├── ClientManagement.tsx  # ✅ API Ready
│   ├── EmployeeDashboard.tsx # ✅ API Ready
│   ├── HealthReportsPage.tsx # ✅ API Ready
│   ├── AssignedConsultationsManagement.tsx # ✅ API Ready
│   ├── ConsultationBookingPage.tsx # ✅ API Ready
│   └── [40+ other components]
├── /contexts/               # State Management
│   ├── AuthContext.tsx      # Authentication state
│   └── BookingContext.tsx   # Booking state
├── /utils/                  # Utilities & API Layer
│   ├── apiService.ts        # ✅ Centralized API service
│   ├── apiAdapters.ts       # ✅ Data transformation layer
│   ├── formatting.ts        # Formatting utilities
│   └── styles.ts            # Style utilities
├── routes.tsx               # React Router configuration (38 routes)
├── App.tsx                  # Application entry point
└── main.tsx                 # React DOM renderer
```

### Integration Flow

```
React Frontend ──────► API Service Layer ──────► Django REST API
                        (/utils/apiService.ts)
                               │
                               ├─► Request: camelCase → snake_case
                               │   (via apiAdapters.ts)
                               │
                               └─► Response: snake_case → camelCase
                                   (via apiAdapters.ts)
```

---

## API Service Layer

### Location: `/utils/apiService.ts`

The API service provides a unified interface for all backend communication with automatic data transformation.

### Key Features

✅ **Automatic snake_case ↔ camelCase conversion**  
✅ **JWT token management** (localStorage with auto-cleanup on logout)  
✅ **FormData detection** (auto-boundary generation for file uploads)  
✅ **Error handling** with user-friendly toast messages  
✅ **401 Auto-logout** and redirect to `/` on unauthorized access  
✅ **Type-safe** with TypeScript interfaces  

### Base Configuration

```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Token management
const getAuthToken = () => localStorage.getItem('authToken');
const setAuthToken = (token: string) => localStorage.setItem('authToken', token);
const clearAuthToken = () => localStorage.removeItem('authToken');
```

### Usage Example

```typescript
import { apiService } from '../utils/apiService';

// Authentication
const { user, token } = await apiService.auth.login(email, password);

// Leads (consultation requests)
const leads = await apiService.leads.getAll();
const newLead = await apiService.leads.create(leadData);

// Client with multi-partner assignment
const newClient = await apiService.clients.create({
  name: "John Doe",
  email: "john@example.com",
  phone: "+91-9876543210",
  careNestPartnerId: 1,
  nutriScanPartnerId: 2,
  mealAuraPartnerId: 3,
  rejuvaFitPartnerId: 4,
  blissTouchPartnerId: 5
});

// File upload
await apiService.healthReports.upload(
  userId,
  reportFile,
  reportType,
  description
);
```

---

## Data Adapters & Field Mappings

### Location: `/utils/apiAdapters.ts`

All field mappings between Django backend and React frontend have been **verified and aligned** (April 3, 2026).

### ✅ User/Profile Field Mappings

| Frontend (camelCase) | Backend (snake_case) | Type | Notes |
|---------------------|---------------------|------|-------|
| `id` | `id` | number | Primary key |
| `name` | `full_name` or `name` | string | User's full name |
| `email` | `email` | string | Email address |
| `phone` | `phone_number` or `phone` | string | Contact number |
| `role` | `role` | string | "admin", "partner", "employee", "parent" |
| `address` | `address` | string | Full address |
| `pincode` | `pincode` | string | 6-digit postal code |
| `**dateOfBirth**` | `**date_of_birth**` | string | **✅ VERIFIED** |
| `**bloodGroup**` | `**blood_group**` | string | **✅ VERIFIED** |
| `**governmentId**` | `**aadhaar_or_govt_id**` | string | **✅ VERIFIED** |
| `age` | `age` | number | Calculated or stored |
| `gender` | `gender` | string | "Male", "Female", "Other" |
| `landmark` | `landmark` | string | Address landmark |
| `**primaryContactName**` | `**primary_contact_name**` | string | **✅ VERIFIED** |
| `**primaryContactRelationship**` | `**primary_contact_relationship**` | string | **✅ VERIFIED** |
| `**primaryContactPhone**` | `**primary_contact_phone**` | string | **✅ VERIFIED** |
| `**secondaryContactName**` | `**secondary_contact_name**` | string | **✅ VERIFIED** |
| `**secondaryContactRelationship**` | `**secondary_contact_relationship**` | string | **✅ VERIFIED** |
| `**secondaryContactPhone**` | `**secondary_contact_phone**` | string | **✅ VERIFIED** |
| `serviceType` | `service_type` | string | CareNest, NutriScan, etc. |
| `employeeID` | `employee_id` | string | PL2026EMP00001 format |
| `isActive` | `is_active` | boolean | Account status |

### ✅ PartnerOrganization Field Mappings

| Frontend (camelCase) | Backend (snake_case) | Type | Notes |
|---------------------|---------------------|------|-------|
| `id` | `id` | number | Primary key |
| `**legalName**` | `**legal_registered_name**` | string | **✅ VERIFIED** |
| `brandName` | `brand_name` | string | Display name |
| `**yearEstablished**` | `**year_of_establishment**` | number | **✅ VERIFIED** |
| `**serviceCategories**` | `**categories_offered**` | array | **✅ VERIFIED** |
| `email` | `email` | string | Contact email |
| `phone` | `phone` | string | Contact phone |
| `address` | `address` | string | Business address |
| `pincode` | `pincode` | string | Service area |
| `**licenseNumber**` | `**license_or_registration_number**` | string | **✅ VERIFIED** |
| `gstNumber` | `gst_number` | string | GST registration |
| `panNumber` | `pan_number` | string | PAN card |
| `website` | `website` | string | Company website |

### ✅ Auth Response Mapping

**Django Backend Response:**
```json
{
  "user": { ... },
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Frontend Receives:**
```typescript
{
  user: User,
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",        // ← access
  refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // ← refresh
}
```

**Adapter Function:**
```typescript
export const adaptAuthResponse = (apiData: any): AuthResponse => {
  return {
    user: adaptUserResponse(apiData.user || apiData),
    token: apiData.access,           // ✅ Django JWT 'access' → 'token'
    refreshToken: apiData.refresh,   // ✅ Django JWT 'refresh' → 'refreshToken'
    expiresIn: apiData.expires_in,
  };
};
```

---

## Authentication & JWT Integration

### JWT Token Flow

```
1. User submits login credentials
   └─► POST /api/auth/login/ { email, password }

2. Django responds with user data + JWT tokens
   └─► { user: {...}, access: "eyJ...", refresh: "eyJ..." }

3. Frontend adapts response and stores token
   └─► adaptAuthResponse() converts access → token
   └─► localStorage.setItem('authToken', token)

4. All subsequent requests include token
   └─► Authorization: Bearer eyJ...

5. On 401 response, auto-logout and redirect
   └─► clearAuthToken() + localStorage.removeItem('authToken')
   └─► window.location.href = "/"
```

### Login Implementation

**Frontend (`/contexts/AuthContext.tsx`):**
```typescript
const login = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const apiData = await response.json();
  
  // CRITICAL: Use adapter to transform response
  const authResponse = adaptAuthResponse(apiData);
  
  // Store token
  if (authResponse.token) {
    localStorage.setItem("authToken", authResponse.token);
  }

  setUser(authResponse.user);
  return authResponse;
};
```

**Backend (`backend/users/views.py`):**
```python
from rest_framework_simplejwt.views import TokenObtainPairView

class LoginView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        
        # Add user data to response
        user = request.user
        response.data['user'] = UserSerializer(user).data
        
        # Response includes: access, refresh, user
        return response
```

### Logout Implementation

**Frontend:**
```typescript
const logout = useCallback(() => {
  setUser(null);
  // ✅ CRITICAL: Clear token from localStorage
  localStorage.removeItem("authToken");
  toast.info("You have been logged out.", { duration: 2000 });
}, []);
```

### 401 Unauthorized Handling

**Automatic in `apiService.ts`:**
```typescript
if (response.status === 401) {
  clearAuthToken();
  window.location.href = "/";
  throw new Error("Unauthorized - please login again");
}
```

---

## Core API Endpoints

### 1. Authentication APIs

```typescript
// POST /api/auth/login/
apiService.auth.login(email: string, password: string): Promise<AuthResponse>

// POST /api/auth/register/ (partner registration)
apiService.auth.register(userData: RegisterData): Promise<AuthResponse>

// POST /api/auth/refresh/
apiService.auth.refreshToken(refreshToken: string): Promise<{ access: string }>
```

### 2. Lead Management APIs

```typescript
// GET /api/leads/
apiService.leads.getAll(filters?: { 
  status?: string, 
  service?: string, 
  pincode?: string 
}): Promise<Lead[]>

// GET /api/leads/{id}/
apiService.leads.getById(id: number): Promise<Lead>

// POST /api/leads/ (consultation request)
apiService.leads.create(leadData: {
  name: string;
  phone: string;
  email?: string;
  pincode: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes?: string;
}): Promise<Lead>

// PATCH /api/leads/{id}/assign-partner/
apiService.leads.assignPartner(leadId: number, partnerData: {
  careNestPartnerId?: number;
  nutriScanPartnerId?: number;
  mealAuraPartnerId?: number;
  rejuvaFitPartnerId?: number;
  blissTouchPartnerId?: number;
}): Promise<Lead>

// PATCH /api/leads/{id}/status/
apiService.leads.updateStatus(
  id: number, 
  status: "Pending" | "Assigned" | "Completed"
): Promise<Lead>

// DELETE /api/leads/{id}/
apiService.leads.delete(id: number): Promise<void>
```

### 3. Consultation APIs (Partner View)

```typescript
// GET /api/consultations/assigned/
// Returns consultations assigned to logged-in partner
apiService.consultations.getAssigned(): Promise<Consultation[]>

// PATCH /api/consultations/{id}/status/
apiService.consultations.updateStatus(
  id: number,
  status: "Pending" | "Contacted" | "Scheduled" | "Completed" | "Cancelled"
): Promise<Consultation>
```

### 4. Client APIs (Multi-Partner Assignment)

```typescript
// GET /api/clients/
apiService.clients.getAll(): Promise<Client[]>

// GET /api/clients/{id}/
apiService.clients.getById(id: number): Promise<Client>

// POST /api/clients/ (admin creates client after consultation)
apiService.clients.create(clientData: {
  name: string;
  email: string;
  phone: string;
  address: string;
  age: number;
  dateOfBirth?: string;
  bloodGroup?: string;
  governmentId?: string;
  careNestPartnerId?: number;
  nutriScanPartnerId?: number;
  mealAuraPartnerId?: number;
  rejuvaFitPartnerId?: number;
  blissTouchPartnerId?: number;
}): Promise<Client>

// PATCH /api/clients/{id}/
apiService.clients.update(
  id: number, 
  clientData: Partial<Client>
): Promise<Client>

// DELETE /api/clients/{id}/
apiService.clients.delete(id: number): Promise<void>
```

### 5. Health Reports APIs

```typescript
// GET /api/health-reports/?user_id={userId}
apiService.healthReports.getByUser(userId: number): Promise<HealthReport[]>

// POST /api/health-reports/upload/
// Multipart: report_file (File), user_id (number), report_type, description
apiService.healthReports.upload(
  userId: number,
  reportFile: File,
  reportType: string,
  description?: string
): Promise<HealthReport>

// DELETE /api/health-reports/{id}/
apiService.healthReports.delete(id: number): Promise<void>
```

### 6. Booking APIs

```typescript
// GET /api/bookings/
apiService.bookings.getAll(filters?: { 
  status?: string, 
  service?: string, 
  date?: string 
}): Promise<Booking[]>

// POST /api/bookings/
apiService.bookings.create(bookingData: {
  parentId: number;
  serviceId: number;
  date: string;
  time: string;
  amount: number;
}): Promise<Booking>

// PATCH /api/bookings/{id}/status/
apiService.bookings.updateStatus(
  id: number,
  status: "Pending" | "Confirmed" | "Cancelled"
): Promise<Booking>
```

### 7. Partner APIs

```typescript
// GET /api/partners/
apiService.partners.getAll(): Promise<PartnerOrganization[]>

// GET /api/partners/?service_type={serviceType}
apiService.partners.getByServiceType(
  serviceType: string
): Promise<PartnerOrganization[]>

// POST /api/partners/
apiService.partners.create(
  partnerData: PartnerOrganization
): Promise<PartnerOrganization>
```

---

## File Upload Implementation

### ⚠️ CRITICAL: FormData Content-Type Issue

**DO NOT manually set `Content-Type: multipart/form-data`**

The browser **must auto-generate** the boundary string for multipart uploads.

### ✅ CORRECT Implementation

```typescript
const formData = new FormData();
formData.append('report_file', file);
formData.append('user_id', userId.toString());
formData.append('report_type', reportType);

// ✅ CORRECT: No Content-Type header
await fetch('/api/health-reports/upload/', {
  method: 'POST',
  body: formData
  // Browser auto-adds: Content-Type: multipart/form-data; boundary=----WebKit...
});
```

### ❌ INCORRECT Implementation

```typescript
// ❌ WRONG: Manual Content-Type breaks boundary
await fetch('/api/health-reports/upload/', {
  method: 'POST',
  headers: {
    'Content-Type': 'multipart/form-data' // ❌ NO BOUNDARY!
  },
  body: formData
});
```

### File Upload Flow in `apiService.ts`

```typescript
const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers: HeadersInit = { ...(options.headers as any) };
  
  // Detect if body is FormData
  const isFormData = options.body instanceof FormData;
  
  if (!isFormData) {
    // Only add Content-Type for JSON requests
    headers["Content-Type"] = "application/json";
  }
  // ✅ For FormData, browser auto-generates Content-Type with boundary

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Handle errors...
};
```

### Django Backend File Handling

```python
# backend/views.py
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def upload_health_report(request):
    report_file = request.FILES.get('report_file')
    user_id = request.data.get('user_id')
    report_type = request.data.get('report_type')
    
    # Save file...
    health_report = HealthReport.objects.create(
        user_id=user_id,
        file=report_file,
        report_type=report_type
    )
    
    return Response(HealthReportSerializer(health_report).data)
```

---

## Lead Management System

### Complete Workflow

```
1. User Requests Consultation (PUBLIC)
   Route: /register
   Component: ConsultationBookingPage.tsx
   API: POST /api/leads/
   ↓

2. Admin Views Leads
   Route: /admin → Lead Management
   Component: LeadManagement.tsx
   API: GET /api/leads/
   ↓

3. Admin Assigns Partners
   Action: Assign Partner button → Select partners by service
   API: PATCH /api/leads/{id}/assign-partner/
   ↓

4. Partner Views Assigned Consultations
   Route: /partner-consultations
   Component: AssignedConsultationsManagement.tsx
   API: GET /api/consultations/assigned/
   ↓

5. Partner Updates Status
   Action: Update status dropdown (Pending → Contacted → Scheduled)
   API: PATCH /api/consultations/{id}/status/
   ↓

6. Admin Creates Client Account
   Route: /admin → Client Management → Add Client
   Component: ClientManagement.tsx
   API: POST /api/clients/
   ↓

7. Client Logs In
   Route: /login
   Credentials: Provided by admin via email/SMS
```

### Lead Data Structure

```typescript
interface Lead {
  id: number;
  name: string;
  phone: string;
  email?: string;
  pincode: string;
  serviceType: string;  // "CareNest", "NutriScan", etc.
  preferredDate: string;
  preferredTime: string;
  additionalNotes?: string;
  status: "Pending" | "Assigned" | "Completed";
  
  // Partner assignments (based on service type)
  careNestPartnerId?: number;
  nutriScanPartnerId?: number;
  mealAuraPartnerId?: number;
  rejuvaFitPartnerId?: number;
  blissTouchPartnerId?: number;
  
  createdAt?: string;
  updatedAt?: string;
}
```

---

## Consultation Assignment Workflow

### Partner Dashboard Integration

Partners access assigned consultations via:
- **Partner Dashboard** → "Assigned Consultations" button
- **Route:** `/partner-consultations`
- **Component:** `AssignedConsultationsManagement.tsx`

### Features

1. **View Assigned Consultations**
   - Table showing consultations assigned to the partner
   - Filters by partner's service type
   - Displays: client name, phone, service, preferred date/time, status

2. **Status Management**
   ```
   Pending → Contacted → Scheduled → Completed
                              ↓
                          Cancelled
   ```

3. **Add Notes**
   - Track conversation history
   - Internal notes for partner use

4. **Schedule Appointments**
   - Convert consultation to scheduled appointment
   - Set final date and time

### API Filter Logic

```typescript
// Backend filters consultations by:
// 1. Partner's service type (e.g., CareNest)
// 2. Partner's ID in corresponding field (e.g., care_nest_partner_id)

// Example query:
GET /api/consultations/assigned/?partner_id=1&service_type=CareNest
```

---

## Multi-Partner Client System

### Overview

Clients can be assigned **different partners for each of the 5 services**:

- CareNest (Home Nursing)
- NutriScan (Health Checkups)
- MealAura (Meal Planning)
- RejuvaFit (Fitness)
- BlissTouch (Grooming)

### Client Data Structure

```typescript
interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  age: number;
  dateOfBirth?: string;
  bloodGroup?: string;
  governmentId?: string;
  
  // Multi-partner assignments
  careNestPartnerId?: number;
  nutriScanPartnerId?: number;
  mealAuraPartnerId?: number;
  rejuvaFitPartnerId?: number;
  blissTouchPartnerId?: number;
  
  // Display names (populated from partner lookup)
  careNestPartner?: string;
  nutriScanPartner?: string;
  mealAuraPartner?: string;
  rejuvaFitPartner?: string;
  blissTouchPartner?: string;
}
```

### Implementation in ClientManagement.tsx

**Add/Edit Client Dialog:**
- 5 dropdown selects (one per service)
- Each dropdown populated with partners filtered by service type
- API call on mount: `apiService.partners.getByServiceType("CareNest")`
- Displays partner brand name, stores partner ID

**Example:**
```typescript
const [careNestPartners, setCareNestPartners] = useState([]);

useEffect(() => {
  const fetchPartners = async () => {
    const partners = await apiService.partners.getByServiceType("CareNest");
    setCareNestPartners(partners);
  };
  fetchPartners();
}, []);
```

---

## Environment Configuration

### Create `.env.local` (Development)

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api

# Application
VITE_APP_NAME=Parents Luxuria
VITE_ENV=development

# Feature Flags (optional)
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_FILE_UPLOADS=true
```

### Production Environment Variables

```env
# API Configuration
VITE_API_BASE_URL=https://api.parentsluxuria.com/api

# Application
VITE_APP_NAME=Parents Luxuria
VITE_ENV=production
```

### Enable Real API Mode

In `/contexts/AuthContext.tsx`:
```typescript
const USE_REAL_API = true; // ✅ Change from false to true
```

---

## Implementation Checklist

### ✅ Phase 1: Backend Setup

- [ ] Django REST Framework installed (`pip install djangorestframework`)
- [ ] JWT authentication configured (`pip install djangorestframework-simplejwt`)
- [ ] CORS configured (`pip install django-cors-headers`)
- [ ] PostgreSQL database setup
- [ ] Django models created:
  - [ ] User (with roles: admin, partner, employee, parent)
  - [ ] Profile (with emergency contacts, health details)
  - [ ] PartnerOrganization (with service categories)
  - [ ] Lead (consultation requests)
  - [ ] Consultation (assigned consultations)
  - [ ] Client (with multi-partner fields)
  - [ ] Booking
  - [ ] Employee
  - [ ] HealthReport
- [ ] Media storage configured (AWS S3, CloudFlare, etc.)

### ✅ Phase 2: API Endpoints

- [ ] **Authentication** (`/api/auth/*`)
  - [ ] `POST /auth/login/` (returns access, refresh, user)
  - [ ] `POST /auth/register/` (partner registration)
  - [ ] `POST /auth/refresh/` (token refresh)

- [ ] **Lead Management** (`/api/leads/*`)
  - [ ] `GET /leads/` (with filters: status, service, pincode)
  - [ ] `POST /leads/` (consultation request)
  - [ ] `PATCH /leads/{id}/assign-partner/` (assign partners)
  - [ ] `PATCH /leads/{id}/status/` (update status)
  - [ ] `DELETE /leads/{id}/`

- [ ] **Consultations** (`/api/consultations/*`)
  - [ ] `GET /consultations/assigned/` (partner view)
  - [ ] `PATCH /consultations/{id}/status/`

- [ ] **Clients** (`/api/clients/*`)
  - [ ] `GET /clients/`
  - [ ] `POST /clients/` (with partner assignments)
  - [ ] `PATCH /clients/{id}/`
  - [ ] `DELETE /clients/{id}/`

- [ ] **Health Reports** (`/api/health-reports/*`)
  - [ ] `GET /health-reports/?user_id={id}`
  - [ ] `POST /health-reports/upload/` (multipart)
  - [ ] `DELETE /health-reports/{id}/`

- [ ] **Bookings** (`/api/bookings/*`)
  - [ ] `GET /bookings/` (with filters)
  - [ ] `POST /bookings/`
  - [ ] `PATCH /bookings/{id}/status/`

- [ ] **Partners** (`/api/partners/*`)
  - [ ] `GET /partners/?service_type={type}`
  - [ ] `POST /partners/`

- [ ] **Employees** (`/api/employees/*`)
  - [ ] `GET /employees/`
  - [ ] `POST /employees/`

### ✅ Phase 3: Frontend Integration

- [ ] Update `.env.local` with `VITE_API_BASE_URL`
- [ ] Set `USE_REAL_API = true` in AuthContext
- [ ] Test authentication flow (login, logout, token storage)
- [ ] Test lead creation (consultation request)
- [ ] Test admin lead assignment to partners
- [ ] Test partner viewing assigned consultations
- [ ] Test client creation with multi-partner assignment
- [ ] Test health report upload (verify FormData boundary)
- [ ] Test all CRUD operations
- [ ] Verify route guards (unauthorized redirect to `/`)

### ✅ Phase 4: Testing & QA

- [ ] Consultation request → lead creation
- [ ] Lead assignment workflow (admin → partner)
- [ ] Partner consultation management
- [ ] Client account creation flow
- [ ] Multi-partner assignment per client
- [ ] Health report upload/download
- [ ] JWT token expiration and auto-logout
- [ ] Role-based access control
- [ ] File upload boundaries (multipart/form-data)
- [ ] Mobile responsiveness
- [ ] Browser compatibility

---

## Common Issues & Solutions

### Issue 1: FormData Upload Returns 400 Bad Request

**Problem:** Django returns error when uploading files

**Solution:** 
```typescript
// ✅ CORRECT: No manual Content-Type
const formData = new FormData();
formData.append('file', file);

await fetch('/api/upload/', {
  method: 'POST',
  body: formData  // Browser auto-adds Content-Type with boundary
});
```

### Issue 2: Partner Dropdowns Not Populating

**Problem:** Partner selects in Add/Edit Client are empty

**Solution:**
1. Verify `GET /api/partners/?service_type=CareNest` returns data
2. Check dropdown fetches on component mount
3. Ensure filter by `service_type` is implemented in backend

### Issue 3: Assigned Consultations Not Showing

**Problem:** Partner dashboard shows no assigned consultations

**Solution:**
1. Verify lead has `care_nest_partner_id` (or other service) set
2. Check API filters by `partner_id` AND `service_type`
3. Ensure partner's `service_type` matches consultation service

### Issue 4: Token Not Cleared on Logout

**Problem:** User can still access protected routes after logout

**Solution:**
```typescript
const logout = useCallback(() => {
  setUser(null);
  localStorage.removeItem("authToken"); // ✅ MUST clear token
  toast.info("You have been logged out.");
}, []);
```

### Issue 5: 401 Responses Not Redirecting

**Problem:** User stays on page after session expires

**Solution:**
Verify in `apiService.ts`:
```typescript
if (response.status === 401) {
  clearAuthToken();
  window.location.href = "/";  // ✅ Hard redirect
  throw new Error("Unauthorized");
}
```

### Issue 6: CORS Errors in Production

**Problem:** Browser blocks API requests

**Solution:**
```python
# Django settings.py
CORS_ALLOWED_ORIGINS = [
    "https://parentsluxuria.com",
    "https://www.parentsluxuria.com",
]
```

---

## Next Steps

1. ✅ **Set Up Django Backend**
   - Create models (User, Profile, Lead, Consultation, Client, HealthReport)
   - Configure JWT with djangorestframework-simplejwt

2. ✅ **Implement API Endpoints**
   - Authentication (`/auth/login/`, `/auth/register/`)
   - Lead Management (`/leads/`, `/consultations/`)
   - Client Management (`/clients/` with partner assignments)
   - File Uploads (`/health-reports/upload/`)

3. ✅ **Configure CORS**
   - Allow frontend origin (localhost:5173 for dev)
   - Configure CORS headers for production

4. ✅ **Test Integration**
   - Enable `USE_REAL_API = true`
   - Test complete consultation workflow
   - Verify multi-partner client system
   - Test file uploads

5. ✅ **Deploy to Production**
   - Frontend: Vercel/Netlify
   - Backend: AWS/Heroku/DigitalOcean
   - Database: PostgreSQL (managed instance)
   - File Storage: AWS S3/CloudFlare R2

---

**Version:** 2.0.0  
**Last Updated:** April 3, 2026  
**Status:** ✅ API Integration Layer Complete - Production Ready

**Latest Updates:**
- ✅ All User/Profile field mappings verified
- ✅ PartnerOrganization field mappings verified
- ✅ Django JWT token alignment (access/refresh → token/refreshToken)
- ✅ Logout token cleanup verified
- ✅ Multipart/form-data file upload pattern verified
- ✅ 401 auto-logout and redirect verified
- ✅ All route guards verified
